
var createScene = async function () {
    var scene = new BABYLON.Scene(engine);

    
    var camera = new BABYLON.ArcRotateCamera("Camera", Math.PI / 2, Math.PI / 3, 5, new BABYLON.Vector3(0, 1, 0), scene);
    camera.attachControl(canvas, true);

    var light = new BABYLON.HemisphericLight("Light", new BABYLON.Vector3(0, 1, 0), scene);

    
    var ground = BABYLON.MeshBuilder.CreateGround("Ground", {width: 10, height: 10}, scene);

    var rootUrl = "https://assets.babylonjs.com/mixamo/";
    var result = await BABYLON.ImportMeshAsync(rootUrl + "Characters/Whiteclown%20N%20Hallin.glb", scene);

    //3D OBJEKTAS
    var hero = result.meshes[0];
    //SUSIEJA ANIMACIJA
    var avatar = new BABYLON.AnimatorAvatar("Clown", hero);

    // pritaiko animacija
    async function loadAnimation(file, name) {
        var source = await BABYLON.ImportMeshAsync(rootUrl + "Animations/" + file, scene, {
            pluginOptions: {
                gltf: {animationStartMode: 0}
            }
        });

        var sourceAnimation = source.animationGroups[0];

        //Match skeleton bone names
        var names = new Map();

        //atitsiko kaulus
        sourceAnimation.targetedAnimations.forEach(function (item) {
            var name = item.target.name.replace(/^mixamorig\d*[:_]?/i, "");

            var bone = result.skeletons[0].bones.find(function (b) {
                return b.name.replace(/^mixamorig\d*[:_]?/i, "") === name;
            });

            if (bone) {
                var node = bone.getTransformNode();
                names.set(item.target.name, node ? node.name : bone.name);
            }
        });

        //pritaiko animacija
        var animation = avatar.retargetAnimationGroup(sourceAnimation, {
            animationGroupName: name,
            mapNodeNames: names
        });

        //paslepia
        source.meshes.forEach(function (mesh) {
            mesh.isVisible = false;
        });

        sourceAnimation.stop();

        return animation;
    }

    var walk = await loadAnimation("Mousey_walking.glb", "Walk");
    var dance = await loadAnimation("Rumba%20Dancing.glb", "Dance");

    var currentAnimation = walk;

    //Select animation
    function playAnimation(animation) {
        currentAnimation.stop();
        currentAnimation = animation;
        currentAnimation.play(true);
    }

    //UI
    var ui = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
    var panel = new BABYLON.GUI.StackPanel();
    panel.width = "160px";
    panel.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
    ui.addControl(panel);

    //Create button
    function addButton(text, callback) {
        var button = BABYLON.GUI.Button.CreateSimpleButton(text, text);
        button.width = "140px";
        button.height = "45px";
        button.color = "white";
        button.background = "green";
        button.paddingTop = "8px";
        button.onPointerUpObservable.add(callback);
        panel.addControl(button);
    }

    //Animation buttons
    addButton("Walk", function () {
        playAnimation(walk);
    });

    addButton("Dance", function () {
        playAnimation(dance);
    });

    addButton("Play", function () {
        currentAnimation.play(true);
    });

    addButton("Pause", function () {
        currentAnimation.pause();
    });


    walk.play(true);

    return scene;
};

export default createScene;


var createScene = function () {
    var scene = new BABYLON.Scene(engine);

    var camera = new BABYLON.ArcRotateCamera("Camera", Math.PI / 2, Math.PI / 2.8, 180, new BABYLON.Vector3(0, 12, 0), scene);
    camera.attachControl(canvas, true);

    var light = new BABYLON.HemisphericLight("Light", new BABYLON.Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

    //Sphere
    var sphere = BABYLON.MeshBuilder.CreateSphere("Sphere", {diameter: 2}, scene);

    var materialSphere = new BABYLON.StandardMaterial("Blue", scene);
    materialSphere.diffuseColor = new BABYLON.Color3(0.2, 0.6, 1);
    materialSphere.alpha = 0.2;
    sphere.material = materialSphere;

    //Import rabbit
    BABYLON.SceneLoader.ImportMesh("", "https://assets.babylonjs.com/meshes/", "Rabbit.babylon", scene, function (newMeshes, particleSystems, skeletons) {

        //suranda skeleta 0
        var mesh = newMeshes.find(function (m) {
            return m.skeleton === skeletons[0];
        });
        //priskiria
        var skeleton = skeletons[0];

        mesh.scaling = new BABYLON.Vector3(0.8, 0.8, 0.8);
        mesh.position = new BABYLON.Vector3(0, 0, 0);

        //Skeleton viewer
        var skeletonViewer = new BABYLON.Debug.SkeletonViewer(skeleton, mesh, scene);
        skeletonViewer.isEnabled = true;
        skeletonViewer.color = BABYLON.Color3.Red();

        console.log(skeleton.bones);

        //Attach sphere to bone
        sphere.attachToBone(skeleton.bones[1], mesh);
        sphere.scaling = new BABYLON.Vector3(0.5, 0.5, 0.5);
        sphere.position.x = 0.3;

        //Scale bone
        var bone = skeleton.bones[2];
        var scale = 1.5;
        bone.scale(scale, scale, scale, true);

        //Start animation
        scene.beginAnimation(skeleton, 0, 100, true, 1.0);
    });

    return scene;
};

export default createScene;

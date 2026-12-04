
var createScene = function () {
    var scene = new BABYLON.Scene(engine);

    //Camera and light
    var camera = new BABYLON.ArcRotateCamera("Camera", -Math.PI / 2, Math.PI / 3, 15, new BABYLON.Vector3(0, 1, 0), scene);
    camera.attachControl(canvas, true);
    var light = new BABYLON.HemisphericLight("Light", new BABYLON.Vector3(0, 1, 0), scene);

    //Ground
    var ground = BABYLON.MeshBuilder.CreateGround("Ground", {width: 12, height: 5}, scene);

    //Colors
    var colors = [
        BABYLON.Color3.Red(),
        BABYLON.Color3.Yellow(),
        BABYLON.Color3.Blue(),
        BABYLON.Color3.Green(),
        new BABYLON.Color3(0.7, 0.3, 1)
    ];

    //Create five boxes and animations
    for (var i = 0; i < 5; i++) {
        var box = BABYLON.MeshBuilder.CreateBox("Box" + i, {size: 1}, scene);
        box.position = new BABYLON.Vector3((i - 2) * 2, 0.5, 0);

        //Material
        var material = new BABYLON.StandardMaterial("Material" + i, scene);
        material.diffuseColor = colors[i];
        box.material = material;

        //Animation
        var animation = new BABYLON.Animation("Jump" + i, "position.y", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);

        //Start time for each box
        var startFrame = i * 30;

        //Animation keys
        var keys = [
            {frame: 0, value: 0.5}
        ];

        if (startFrame > 0) {
            keys.push({frame: startFrame, value: 0.5});
        }

        keys.push({frame: startFrame + 15, value: 2});
        keys.push({frame: startFrame + 30, value: 0.5});
        keys.push({frame: 180, value: 0.5});

        animation.setKeys(keys);

        //Start animation
        scene.beginDirectAnimation(box, [animation], 0, 180, true);
    }

    return scene;
};

export default createScene;

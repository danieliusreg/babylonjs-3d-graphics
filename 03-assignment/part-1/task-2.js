
var createScene = function () {
    var scene = new BABYLON.Scene(engine);

    //Camera and light
    var camera = new BABYLON.ArcRotateCamera("Camera", -Math.PI / 2, Math.PI / 3, 10, new BABYLON.Vector3(0, 1, 0), scene);
    camera.attachControl(canvas, true);
    var light = new BABYLON.HemisphericLight("Light", new BABYLON.Vector3(0, 1, 0), scene);

    //Ground
    var ground = BABYLON.MeshBuilder.CreateGround("Ground", {width: 6, height: 5}, scene);

    //Box
    var box1 = BABYLON.MeshBuilder.CreateBox("Box1", {width: 1.5, height: 1, depth: 0.8}, scene);
    box1.position.y = 0.5;

    //Material
    var materialBox = new BABYLON.StandardMaterial("Blue", scene);
    materialBox.diffuseColor = BABYLON.Color3.Blue();
    box1.material = materialBox;

    //First animation - jumping
    var animation1 = new BABYLON.Animation("Jump", "position.y", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);

    var keys1 = [
        {frame: 0, value: 0.5},
        {frame: 30, value: 2},
        {frame: 60, value: 0.5}
    ];

    animation1.setKeys(keys1);

    //Second animation - rotation
    var animation2 = new BABYLON.Animation("Rotate", "rotation.y", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);

    var keys2 = [
        {frame: 0, value: 0},
        {frame: 60, value: Math.PI * 2}
    ];

    animation2.setKeys(keys2);

    //Combine two animations
    scene.beginDirectAnimation(box1, [animation1, animation2], 0, 60, true);

    return scene;
};

export default createScene;

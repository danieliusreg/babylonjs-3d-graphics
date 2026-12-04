
var createScene = function () {
    var scene = new BABYLON.Scene(engine);

    //Camera and light
    var camera = new BABYLON.ArcRotateCamera("Camera", -Math.PI / 2, Math.PI / 3, 12, new BABYLON.Vector3(0, 1, 0), scene);
    camera.attachControl(canvas, true);
    var light = new BABYLON.HemisphericLight("Light", new BABYLON.Vector3(0, 1, 0), scene);

    //Ground
    var ground = BABYLON.MeshBuilder.CreateGround("Ground", {width: 10, height: 5}, scene);

    //Boxes
    var box1 = BABYLON.MeshBuilder.CreateBox("Box1", {size: 1}, scene);
    var box2 = BABYLON.MeshBuilder.CreateBox("Box2", {size: 1}, scene);
    var box3 = BABYLON.MeshBuilder.CreateBox("Box3", {size: 1}, scene);
    var box4 = BABYLON.MeshBuilder.CreateBox("Box4", {size: 1}, scene);

    //Positioning boxes
    box1.position = new BABYLON.Vector3(-3, 0.5, 0);
    box2.position = new BABYLON.Vector3(-1, 0.5, 0);
    box3.position = new BABYLON.Vector3(1, 0.5, 0);
    box4.position = new BABYLON.Vector3(3, 0.5, 0);

    //Materials
    var material1 = new BABYLON.StandardMaterial("Red", scene);
    material1.diffuseColor = BABYLON.Color3.Red();

    var material2 = new BABYLON.StandardMaterial("Yellow", scene);
    material2.diffuseColor = BABYLON.Color3.Yellow();

    var material3 = new BABYLON.StandardMaterial("Blue", scene);
    material3.diffuseColor = BABYLON.Color3.Blue();

    var material4 = new BABYLON.StandardMaterial("Green", scene);
    material4.diffuseColor = BABYLON.Color3.Green();

    //Applying materials
    box1.material = material1;
    box2.material = material2;
    box3.material = material3;
    box4.material = material4;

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

    //First animation group
    var animationGroup1 = new BABYLON.AnimationGroup("Group1", scene);
    animationGroup1.addTargetedAnimation(animation1, box1);
    animationGroup1.addTargetedAnimation(animation1, box3);

    //Second animation group
    var animationGroup2 = new BABYLON.AnimationGroup("Group2", scene);
    animationGroup2.addTargetedAnimation(animation2, box2);
    animationGroup2.addTargetedAnimation(animation2, box4);

    //Start animations
    animationGroup1.start(true);
    animationGroup2.start(true);

    return scene;
};

export default createScene;

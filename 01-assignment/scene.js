export const createScene = function () {
    // This creates a basic Babylon Scene object (non-mesh)
    var scene = new BABYLON.Scene(engine);

    // This creates and positions a free camera (non-mesh)
    var camera = new BABYLON.FreeCamera("camera1", new BABYLON.Vector3(1, 5, -10), scene);

    // This targets the camera to scene origin
    camera.setTarget(BABYLON.Vector3.Zero());

    // This attaches the camera to the canvas
    camera.attachControl(canvas, true);

    // This creates a light, aiming 0,1,0 - to the sky (non-mesh)
    var light = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(0, 1, 0), scene);

    // Default intensity is 1. Let's dim the light a small amount
    light.intensity = 0.8;

    //helperis
    // Helper - kosmoso fonas

    var spaceFailai = [
        "textures/Space/space_right.jpg",
        "textures/Space/space_left.jpg",
        "textures/Space/space_up.jpg",
        "textures/Space/space_down.jpg",
        "textures/Space/space_front.jpg",
        "textures/Space/space_back.jpg"
    ];

    var spaceTexture = new BABYLON.CubeTexture("", scene, null, false, spaceFailai);

    var skybox = scene.createDefaultSkybox(spaceTexture, false, 100);


    //medziagos
    var balta = new BABYLON.StandardMaterial("balta", scene);
    balta.diffuseColor = new BABYLON.Color3(0.59, 0.59, 0.59);

    var raudona = new BABYLON.StandardMaterial("raudona", scene);
    raudona.diffuseColor = new BABYLON.Color3(1, 0, 0);

    var melyna = new BABYLON.StandardMaterial("melyna", scene);
    melyna.diffuseColor = new BABYLON.Color3(0, 0.5, 1);
    melyna.alpha = 0.6;

    var geltona = new BABYLON.StandardMaterial("geltona", scene);
    geltona.diffuseColor = new BABYLON.Color3(1, 0.3, 0);
    //sciecia
    geltona.emissiveColor = new BABYLON.Color3(1, 0.2, 0);

    var pilka = new BABYLON.StandardMaterial("pilka", scene);
    pilka.diffuseColor = new BABYLON.Color3(0.3, 0.3, 0.3);

    var ruda = new BABYLON.StandardMaterial("ruda", scene);
    ruda.diffuseColor = new BABYLON.Color3(0.59, 0.51, 0.03);

    var melyna1 = new BABYLON.StandardMaterial("melyna1", scene);
    melyna1.diffuseColor = new BABYLON.Color3(0.03, 0.21, 0.38);


    var ground_medziaga = new BABYLON.StandardMaterial("ground_medziaga", scene);
    ground_medziaga.diffuseTexture = new BABYLON.Texture("https://www.babylonjs-playground.com/textures/ground.jpg", scene);

    //raketa

    var raketos_virsus = BABYLON.MeshBuilder.CreateCylinder("raketos_virsus", {diameter: 1, height: 1, tessellation: 32, diameterBottom: 2.2}, scene);
    var raketos_apacia = BABYLON.MeshBuilder.CreateCylinder("raketos_apacia", {diameter: 1.5, height: 1, tessellation: 32, diameterTop: 2.2}, scene);
    var raketos_pagrindas = BABYLON.MeshBuilder.CreateCylinder("raketos_pagrindas", {diameter: 2.2, height: 1, tessellation: 32}, scene);
    var raketos_smaigalys = BABYLON.MeshBuilder.CreateCylinder("raketos_smaigalys", {diameter: 1, height: 1, tessellation: 32, diameterTop: 0}, scene);

    raketos_smaigalys.position.y = 5;
    raketos_virsus.position.y = 4;
    raketos_apacia.position.y = 2;
    raketos_pagrindas.position.y = 3;

        //raketos sparnai
        var sparnas4 = BABYLON.MeshBuilder.CreateBox( "sparnas4", { width: 0.25, height: 1.5, depth: 0.3 }, scene);
        var sparnas3 = BABYLON.MeshBuilder.CreateBox( "sparnas3", { width: 0.25, height: 1.5, depth: 0.3 }, scene);
        var sparnas2 = BABYLON.MeshBuilder.CreateBox( "sparnas2", { width: 0.25, height: 1.5, depth: 0.3 }, scene);
        var sparnas1 = BABYLON.MeshBuilder.CreateBox( "sparnas1", { width: 0.25, height: 1.5, depth: 0.3 }, scene);

        sparnas4.position.x = 0;
        sparnas4.position.y = 1;
        sparnas4.position.z = 1;
        sparnas4.rotation.x = -0.4;

        sparnas3.position.x = 0;
        sparnas3.position.y = 1;
        sparnas3.position.z = -1; 
        sparnas3.rotation.x = 0.4;   

        sparnas2.position.x = 1;
        sparnas2.position.y = 1;
        sparnas2.rotation.z = 0.4;

        sparnas1.position.x = -1;
        sparnas1.position.y = 1;
        sparnas1.rotation.z = -0.4;

        //reketos langas
        var langas = BABYLON.MeshBuilder.CreateCapsule("langas", {radius: 0.3, height: 1}, scene);

        langas.position.y = 3;
        langas.position.z = -0.9;
        langas.rotation.z = Math.PI / 2;

        //liepsna

        var ugnies_kelias = [new BABYLON.Vector3(0, 1.5, 0), new BABYLON.Vector3(0, 0.8, 0), new BABYLON.Vector3(0.1, 0.2, 0), new BABYLON.Vector3(-0.1, -0.5, 0)];
        var ugnis = BABYLON.MeshBuilder.CreateTube("ugnis", {path: ugnies_kelias, radius: 0.3}, scene);

        // raketos medziagos
        raketos_smaigalys.material = raudona;

        sparnas1.material = raudona;
        sparnas2.material = raudona;
        sparnas3.material = raudona;
        sparnas4.material = raudona;

        langas.material = melyna;

        ugnis.material = geltona;

        raketos_apacia.material = balta;
        raketos_pagrindas.material = balta;
        raketos_virsus.material = balta;

    //planeta1
    var planeta = BABYLON.MeshBuilder.CreateSphere("planeta",{diameter: 3,segments: 32},scene);

    planeta.position.x = 5;
    planeta.position.y = 5;
    planeta.position.z = 7;

    var ziedas = BABYLON.MeshBuilder.CreateTorus("ziedas", {diameter: 4,segments: 32},scene);

    ziedas.position.x = 5;
    ziedas.position.y = 5;
    ziedas.position.z = 7;
    ziedas.rotation.x = -0.5;
    ziedas.rotation.z = -0.3;

        //planetos medziagos

        planeta.material = ruda;
        ziedas.material = ruda;

    //planeta2
    var planeta2 = BABYLON.MeshBuilder.CreateIcoSphere("planeta2", {radius: 1, subdivisions: 2}, scene);

    planeta2.position.x = 2;
    planeta2.position.y = 7;
    planeta2.position.z = 25;

        //planetos medziagos

        planeta2.material = melyna1;

    //asteraudas
    var asteroidas = BABYLON.MeshBuilder.CreatePolyhedron("asteroidas",{type: 2,size: 0.8},scene);

    asteroidas.position.x = -4;
    asteroidas.position.y = 6;
    asteroidas.position.z = 3;

    asteroidas.material = pilka;

    //linijos
    var linija1 = BABYLON.MeshBuilder.CreateLines("linija1", {points: [new BABYLON.Vector3(-4.5, 6.3, 3), new BABYLON.Vector3(-7, 8, 3)]}, scene);
    var linija2 = BABYLON.MeshBuilder.CreateLines("linija2", {points: [new BABYLON.Vector3(-4.5, 6, 3), new BABYLON.Vector3(-7, 7, 3)]}, scene);
    var linija3 = BABYLON.MeshBuilder.CreateLines("linija3", {points: [new BABYLON.Vector3(-4.5, 5.7, 3), new BABYLON.Vector3(-7, 6, 3)]}, scene);

    // Our built-in 'ground' shape.
    var ground = BABYLON.MeshBuilder.CreateGround("ground", {width: 6, height: 6}, scene);

    ground.material = ground_medziaga;


    //animacija

    var planetos_kryptis = true;
    var ugnies_dydis = 0;

    scene.registerBeforeRender(function () {

        // Rotation - planeta2 sukasi
        planeta2.rotate(BABYLON.Axis.Y, Math.PI / 100, BABYLON.Space.LOCAL);

        // Translation - planeta2 juda i desine ir aukstyn
        if (planeta2.position.x < 3 && planetos_kryptis) {
            planeta2.position.x += 0.01;
            planeta2.position.y += 0.005;
        }
        else {
            planetos_kryptis = false;
        }

        // Translation - planeta2 juda i kaire ir zemyn
        if (planeta2.position.x > 1 && !planetos_kryptis) {
            planeta2.position.x -= 0.01;
            planeta2.position.y -= 0.005;
        }
        else {
            planetos_kryptis = true;
        }

        // Scaling - ugnis dideja ir mazeja
        ugnies_dydis += 0.05;
        ugnis.scaling.x = 1 + Math.sin(ugnies_dydis) * 0.3;

    });

    //garsas

    // var garsas = new BABYLON.Sound("garsas", "sounds/gunshot.wav", scene);

    // setInterval(() => garsas.play(), 3000);

    return scene;
};
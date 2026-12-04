
export const createScene = function () {
    var scena = new BABYLON.Scene(engine);

    var kamera = new BABYLON.FreeCamera("kamera", new BABYLON.Vector3(0, 8, -20), scena);
    kamera.setTarget(BABYLON.Vector3.Zero());
    kamera.attachControl(canvas, true);

    var sviesa = new BABYLON.HemisphericLight("sviesa", new BABYLON.Vector3(0, 1, 0), scena);
    sviesa.intensity = 0.7;

    // 1 uzduotis - Pivot
    var planeta = BABYLON.MeshBuilder.CreateSphere("planeta", {diameter: 2}, scena);
    planeta.position.x = 5;
    planeta.setPivotPoint(new BABYLON.Vector3(-5, 0, 0));

    scena.registerBeforeRender(function () {
        planeta.rotation.y += 0.01;
    });

    // 4 uzduotis - Mesh Interactions
    var planetosMedziaga = new BABYLON.StandardMaterial("planetosMedziaga", scena);
    planetosMedziaga.diffuseColor = new BABYLON.Color3(0, 0, 0);
    planeta.material = planetosMedziaga;

    var kita = false;

    planeta.actionManager = new BABYLON.ActionManager(scena);
    planeta.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, function () {
        kita = !kita;
        if (kita) {
            planetosMedziaga.diffuseColor = new BABYLON.Color3(0.49, 0.3, 0.01);
        } else {
            planetosMedziaga.diffuseColor = new BABYLON.Color3(0, 0, 0);
        }
    }));

    // 3 uzduotis - Seseliai
    var seseliuSviesa = new BABYLON.DirectionalLight("seseliuSviesa", new BABYLON.Vector3(-1, -2, -1), scena);
    seseliuSviesa.position = new BABYLON.Vector3(5, 10, 5);
    
    // isjungia automatini seseliu plota
    seseliuSviesa.autoUpdateExtends = false;
    // nustato dydi ploto
    seseliuSviesa.shadowFrustumSize = 30;

    var seseliuGeneratorius = new BABYLON.ShadowGenerator(2048, seseliuSviesa);

    seseliuGeneratorius.addShadowCaster(planeta);


    // Veidrodines grindys
    var zeme = BABYLON.MeshBuilder.CreateGround("zeme", {width: 20, height: 20}, scena);
    zeme.position.y = -6;

    var veidrodzioMedziaga = new BABYLON.StandardMaterial("veidrodzioMedziaga", scena);
    var veidrodzioTekstura = new BABYLON.MirrorTexture("veidrodzioTekstura", 1024, scena, true);

    veidrodzioTekstura.mirrorPlane = new BABYLON.Plane(0, -1, 0, -2);
    veidrodzioTekstura.renderList = [planeta];

    veidrodzioMedziaga.reflectionTexture = veidrodzioTekstura;
    veidrodzioMedziaga.diffuseColor = new BABYLON.Color3(0.21, 0.21, 0.21);
    zeme.material = veidrodzioMedziaga;
    zeme.receiveShadows = true;

    // 7 uzduotis - Physics
    var fizika = new BABYLON.HavokPlugin();
    scena.enablePhysics(new BABYLON.Vector3(0, -9.81, 0), fizika);

    // Fizinis pagrindas
    var pagrindas = BABYLON.MeshBuilder.CreateBox("pagrindas", {width: 20, height: 0.2, depth: 20}, scena);
    pagrindas.position.y = -2.1;
    pagrindas.isVisible = false;

    new BABYLON.PhysicsAggregate(pagrindas, BABYLON.PhysicsShapeType.BOX, {mass: 0}, scena);

    // Asteroidai
    for (var i = 0; i < 5; i++) {
        var asteroidas = BABYLON.MeshBuilder.CreateIcoSphere("asteroidas" + i, {radius: 0.6, subdivisions: 2}, scena);
        asteroidas.position = new BABYLON.Vector3((i - 2) * 0.5, 7 + i * 30, -4);

        var asteroidoMedziaga = new BABYLON.StandardMaterial("asteroidoMedziaga" + i, scena);
        asteroidoMedziaga.diffuseColor = new BABYLON.Color3(0.4, 0.3, 0.2);
        asteroidas.material = asteroidoMedziaga;

        new BABYLON.PhysicsAggregate(asteroidas, BABYLON.PhysicsShapeType.SPHERE, {mass: 1, restitution: 0.5}, scena);

        seseliuGeneratorius.addShadowCaster(asteroidas);
        veidrodzioTekstura.renderList.push(asteroidas);
    }

    // 2 uzduotis - Mesh (UFO)
    BABYLON.SceneLoader.ImportMesh("", "https://assets.babylonjs.com/meshes/", "ufo.glb", scena, function (modeliai) {
        var laivas = modeliai[0];
        laivas.position = new BABYLON.Vector3(0, 2, 0);
        laivas.scaling = new BABYLON.Vector3(1, 1, 1);

        // 4 uzduotis - UFO Interaction
        modeliai.forEach(function (modelis) {
            if (modelis instanceof BABYLON.Mesh) {
                modelis.actionManager = new BABYLON.ActionManager(scena);

                modelis.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPointerOverTrigger, function () {
                    laivas.scaling = new BABYLON.Vector3(3, 3, 3);
                }));

                modelis.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPointerOutTrigger, function () {
                    laivas.scaling = new BABYLON.Vector3(1, 1, 1);
                }));
            }
        });

        // UFO seselis ir atspindys
        modeliai.forEach(function (modelis) {
            if (modelis instanceof BABYLON.Mesh) {
                seseliuGeneratorius.addShadowCaster(modelis);
                veidrodzioTekstura.renderList.push(modelis);
            }
        });

        // 5 uzduotis - Particle System
        var daleles = new BABYLON.ParticleSystem("daleles", 1000, scena);
        daleles.particleTexture = new BABYLON.Texture("https://assets.babylonjs.com/textures/flare.png", scena);
        daleles.emitter = laivas;
        // vieta kur atsiranda
        daleles.minEmitBox = new BABYLON.Vector3(0, 0.4, 0);
        daleles.maxEmitBox = new BABYLON.Vector3(0, 0.4, 0);
        daleles.color1 = new BABYLON.Color4(1, 0, 0, 1);
        daleles.color2 = new BABYLON.Color4(1, 0.3, 0, 1);
        daleles.colorDead = new BABYLON.Color4(0, 0, 0, 0);
        daleles.minSize = 0.1;
        daleles.maxSize = 0.3;
        daleles.minLifeTime = 0.2;
        daleles.maxLifeTime = 0.6;
        daleles.emitRate = 200;
        daleles.direction1 = new BABYLON.Vector3(-0.2, -1, -0.2);
        daleles.direction2 = new BABYLON.Vector3(0.2, -1, 0.2);
        daleles.minEmitPower = 1;
        daleles.maxEmitPower = 2;
        daleles.gravity = new BABYLON.Vector3(0, -1, 0);
        daleles.start();

        // 6 uzduotis - Events
        var klavisai = {};

        scena.onKeyboardObservable.add(function (klavisoIvykis) {
            if (klavisoIvykis.type === BABYLON.KeyboardEventTypes.KEYDOWN) {
                klavisai[klavisoIvykis.event.code] = true;
            }
            if (klavisoIvykis.type === BABYLON.KeyboardEventTypes.KEYUP) {
                klavisai[klavisoIvykis.event.code] = false;
            }
        });

        scena.registerBeforeRender(function () {
            var greitis = 0.1;

            if (klavisai["KeyW"]) laivas.position.z += greitis;
            if (klavisai["KeyS"]) laivas.position.z -= greitis;
            if (klavisai["KeyA"]) laivas.position.x -= greitis;
            if (klavisai["KeyD"]) laivas.position.x += greitis;
            if (klavisai["Space"]) laivas.position.y += greitis;
            if (klavisai["ShiftLeft"]) laivas.position.y -= greitis;

            if (laivas.position.y < 0) laivas.position.y = 0;
        });
    });

    return scena;
};

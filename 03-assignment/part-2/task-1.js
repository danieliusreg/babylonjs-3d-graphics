
var createScene = function () {
    var scene = new BABYLON.Scene(engine);

    //Camera and light
    var camera = new BABYLON.ArcRotateCamera("Camera", -Math.PI / 2, Math.PI / 3, 7, new BABYLON.Vector3(0, 1, 0), scene);
    camera.attachControl(canvas, true);
    var light = new BABYLON.HemisphericLight("Light", new BABYLON.Vector3(0, 1, 0), scene);

    //Box and ground
    var box = BABYLON.MeshBuilder.CreateBox("Box", {size: 1}, scene);
    box.position.y = 0.5;

    var ground = BABYLON.MeshBuilder.CreateGround("Ground", {width: 5, height: 5}, scene);

    //Material
    var material = new BABYLON.StandardMaterial("Material", scene);
    material.diffuseColor = new BABYLON.Color3(0.2, 0.5, 1);
    box.material = material;

    var raised = false;

    //GUI
    var advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");
    advancedTexture.idealHeight = 700;

    //Left panel
    var panel = new BABYLON.GUI.StackPanel();
    panel.width = "210px";
    panel.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
    advancedTexture.addControl(panel);

    //Function for text
    function addText(text, parent) {
        var label = new BABYLON.GUI.TextBlock();
        label.text = text;
        label.height = "30px";
        label.color = "white";
        label.fontSize = 17;
        parent.addControl(label);
        return label;
    }

    addText("KUBO VALDYMAS", panel);


    //1. Button
    var button = BABYLON.GUI.Button.CreateSimpleButton("Rotate", "Pasukti kubą");
    button.width = "180px";
    button.height = "40px";
    button.color = "white";
    button.background = "green";

    button.onPointerUpObservable.add(function () {
        box.rotation.y += Math.PI / 4;
    });

    panel.addControl(button);

    //2. Checkbox
    var checkbox = new BABYLON.GUI.Checkbox();
    checkbox.width = "20px";
    checkbox.height = "20px";
    checkbox.color = "green";
    checkbox.background = "white";
    checkbox.isChecked = true;

    checkbox.onIsCheckedChangedObservable.add(function (value) {
        ground.isVisible = value;
    });

    var checkHeader = BABYLON.GUI.Control.AddHeader(checkbox, "Rodyti pagrindą", "140px", {isHorizontal: true, controlFirst: true});
    checkHeader.height = "40px";
    checkHeader.color = "white";
    panel.addControl(checkHeader);

    //3. Radio buttons
    function addRadio(text, wireframe) {
        var radio = new BABYLON.GUI.RadioButton();
        radio.width = "20px";
        radio.height = "20px";
        radio.color = "green";
        radio.background = "white";
        radio.group = "RenderMode";
        radio.isChecked = !wireframe;

        radio.onIsCheckedChangedObservable.add(function (value) {
            if (value) {
                material.wireframe = wireframe;
            }
        });

        var header = BABYLON.GUI.Control.AddHeader(radio, text, "140px", {isHorizontal: true, controlFirst: true});
        header.height = "30px";
        header.color = "white";
        panel.addControl(header);
    }

    addRadio("Įprastas vaizdas", false);
    addRadio("Karkasinis vaizdas", true);

    //4. Slider
    addText("Kubo dydis", panel);

    var slider = new BABYLON.GUI.Slider();
    slider.minimum = 0.5;
    slider.maximum = 2;
    slider.value = 1;
    slider.width = "180px";
    slider.height = "20px";
    slider.color = "white";
    slider.background = "gray";

    slider.onValueChangedObservable.add(function (value) {
        box.scaling = new BABYLON.Vector3(value, value, value);
        box.position.y = value / 2 + (raised ? 1 : 0);
    });

    panel.addControl(slider);

    //5. Color picker
    addText("Kubo spalva", panel);

    var picker = new BABYLON.GUI.ColorPicker();
    picker.width = "140px";
    picker.height = "140px";
    picker.value = material.diffuseColor;

    picker.onValueChangedObservable.add(function (value) {
        material.diffuseColor.copyFrom(value);
    });

    panel.addControl(picker);

    //6. Input text
    addText("Kubo pavadinimas", panel);

    var input = new BABYLON.GUI.InputText();
    input.width = "180px";
    input.height = "35px";
    input.text = "Kubas";
    input.color = "white";
    input.background = "black";
    input.autoStretchWidth = false;

    input.onTextChangedObservable.add(function () {
        objectName.text = input.text;
        box.name = input.text;
    });

    panel.addControl(input);

    //Right panel
    var panel2 = new BABYLON.GUI.StackPanel();
    panel2.width = "200px";
    panel2.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
    advancedTexture.addControl(panel2);

    //7. Image
    addText("Kubo tekstūra", panel2);

    var image = new BABYLON.GUI.Image("Grass", "textures/grass.png");
    image.width = "100px";
    image.height = "100px";
    image.isPointerBlocker = true;

    var texture = new BABYLON.Texture("textures/grass.png", scene);

    image.onPointerUpObservable.add(function () {
        if (material.diffuseTexture) {
            material.diffuseTexture = null;
        }
        else {
            material.diffuseTexture = texture;
        }
    });

    panel2.addControl(image);
    addText("Paspausk paveikslėlį", panel2);

    //8. Scroll viewer
    addText("Instrukcijos", panel2);

    var scroll = new BABYLON.GUI.ScrollViewer();
    scroll.width = "180px";
    scroll.height = "160px";
    scroll.background = "black";
    scroll.color = "white";
    panel2.addControl(scroll);

    var instructions = new BABYLON.GUI.TextBlock();
    instructions.width = "150px";
    instructions.height = "460px";
    instructions.color = "white";
    instructions.fontSize = 16;
    instructions.textWrapping = true;

    instructions.text =
        "Mygtukas – pasuka kubą.\n\n" +
        "Varnelė – rodo arba slepia pagrindą.\n\n" +
        "Pasirinkimas – keičia kubo vaizdą.\n\n" +
        "Slankiklis – keičia kubo dydį.\n\n" +
        "Spalvų ratas – keičia spalvą.\n\n" +
        "Teksto laukelis – keičia pavadinimą.\n\n" +
        "Paveikslėlis – keičia tekstūrą.\n\n" +
        "Apskritimas – pakelia arba nuleidžia kubą.\n\n" +
        "Pavadinimo lentelė – atkuria kubo padėtį.";

    scroll.addControl(instructions);

    //9. Ellipse
    var ellipse = new BABYLON.GUI.Ellipse();
    ellipse.width = "25px";
    ellipse.height = "25px";
    ellipse.color = "orange";
    ellipse.thickness = 3;
    ellipse.isPointerBlocker = true;
    advancedTexture.addControl(ellipse);
    ellipse.linkWithMesh(box);

    ellipse.onPointerUpObservable.add(function () {
        raised = !raised;
        box.position.y = box.scaling.y / 2 + (raised ? 1 : 0);
    });

    //10. Rectangle
    var rectangle = new BABYLON.GUI.Rectangle();
    rectangle.width = "140px";
    rectangle.height = "40px";
    rectangle.cornerRadius = 10;
    rectangle.color = "orange";
    rectangle.background = "black";
    rectangle.isPointerBlocker = true;
    advancedTexture.addControl(rectangle);

    rectangle.linkWithMesh(box);
    rectangle.linkOffsetY = -100;

    var objectName = new BABYLON.GUI.TextBlock();
    objectName.text = "Kubas";
    objectName.color = "white";
    objectName.isHitTestVisible = false;
    rectangle.addControl(objectName);

    rectangle.onPointerUpObservable.add(function () {
        raised = false;
        box.position.y = box.scaling.y / 2;
        box.rotation.y = 0;
    });


    return scene;
};

export default createScene;

let outputscreen = document.getElementById("outputs");

function display(number) {
    outputscreen.value += number
}

function allclear() {
    outputscreen.value = "";
}

function deletes() {
    outputscreen.value = outputscreen.value.slice(0, -1)
}

function calculate() {
    try {
        outputscreen.value = eval(outputscreen.value)
    } catch (error) {
        alert("INVALID")
    }
}

function color_change(value) {
    document.getElementById('text').style.color = value
}

function bgcolor_change(value) {
    document.getElementById('text').style.backgroundImage = ''
    document.getElementById('text').style.backgroundColor = value
}

function bg_change(value) {
    document.getElementById('text').style.backgroundImage = `URL(${value})`
}

function change_font(value) {
    document.getElementById('text').style.fontFamily = value
}
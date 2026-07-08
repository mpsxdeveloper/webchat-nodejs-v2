const rooms = [
    { name: "Vue.js", users: [] },
    { name: "Nuxt", users: [] },
    { name: "Vuetify", users: [] },
    { name: "React", users: [] },
    { name: "Angular", users: [] },
    { name: "Node.js", users: [] },
    { name: "Java", users: [] },
    { name: "PHP", users: [] },
    { name: "MySQL", users: [] },
    { name: "Bootstrap", users: [] },
    { name: "Unity", users: [] },
    { name: "Phaser.js", users: [] }
]

const index_action = (req, res) => {    
    res.render('index', { title: 'Index', suggestions: rooms })
}

const room_enter = (req, res) => {
    const selected = req.params.name
    let exists = false
    rooms.map(room => {
        if(room.name === selected) {
            exists = true            
        }
    })
    if(exists) {
        res.render("room", { title: selected })
    }
    else {
        res.render("404", { title: "Erro 404" })
    }
}

const error_404 = (req, res) => {
    res.render("404", { title: "Página não encontrada" })
}

module.exports = {
    index_action,
    room_enter,
    error_404
}

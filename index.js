const jsonServer = require("json-server")

const RBserver = jsonServer.create()

const router = jsonServer.router("db.json")

const middleware = jsonServer.defaults()

const PORT = 6000

RBserver.use(middleware)
RBserver.use(router)

RBserver.listen(PORT,()=>{
    console.log(`Server started at PORT : ${PORT}`)
})
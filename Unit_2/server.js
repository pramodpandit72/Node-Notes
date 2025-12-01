// const http = require('http')

// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'Content-Type': 'text/plain'})
//     res.end('Hello, World! This is my first Node.js server.')
// })

// const port = 4000

// server.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`)
// })



// const server = http.createServer((req, res) => {
//     console.log('URL', req.url)
//     console.log('Methods',req.method)
//     console.log('Headers', req.headers)

//     res.writeHead(200, {'content-type': 'text/plain'})
//     res.end('Check your console for all the detail')
// }) 
// server.listen(3000, () => {
//     console.log('Server is running')
// })


// const server = http.createServer((req, res) => {
//     res.statusCode = 200
//     res.setHeader('Content-type', 'text/html')
//     res.write('<h1>Welcome! </h1>')
//     res.write('<p>This is simple example of req and res. </p>')
//     res.end('we are at the end')
// })

// server.listen(2000, () => {
//     console.log('Server is running')
// })


// ROUTING

// const server = http.createServer((req, res) => {
//     res.setHeader('content-type', 'text/html')

//     if(req.url === '/' && req.method === 'GET') {
//         res.writeHead(200)
//         res.end('<h1>Welcome to the home page.</h1>')
//     }else if(req.url === '/about' &&  req.method === 'GET') {
//         res.writeHead(200)
//         res.end('<h1>This is about page.</h1>')
//     }else if(req.url === '/contact' && req.method === 'GET') {
//         res.writeHead(200)
//         res.end('<h1>This is contact page.</h1>')
//     }else{
//         res.writeHead(404)
//         res.end('<h1>Paeg not found</h1>')
//     }
// })

// server.listen(3000, () => {
//     console.log('Server is running')
// })


// const server = http.createServer((req, res) => {
//     if(req.url === '/' && req.method === 'GET') {
//         res.writeHead(200, {'content-type':'text/html'})
//         res.end('<h1>This is Home Page</h1>')
//     } else if(req.url === '/data' && req.method === 'GET') {
//         res.statusCode = 200
//         res.setHeader('content-type', 'application/json')

//         const data = {
//             message: "Here is your data",
//             success: true
//         }
//         res.end(JSON.stringify(data))

//     }else if(req.url === '/unauthorised' && req.method === 'GET'){
//         res.writeHead(401, {'Content-type' : 'text-plain'})
//         res.end('Unauthorised Access')
//     }else{
//         res.writeHead(404, {'Content-type':'text/plain'})
//         res.end('404 - Page not found')
//     }
// })

// server.listen(3000, () => {
//     console.log("Server is Running")
// })
console.clear();
import { createServer } from "http";

const http = createServer(() => {
    console.log("Hola mundo")
});

http.listen(3000)

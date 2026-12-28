// GET method
async function hello() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

        if(!response.ok)
            throw new Error("error: failed to fetch");

        const data = await response.json();

        const { id, title } = data;

        console.log("id: " , id);
        console.log("title: " , title);
    }
    catch(err){
        console.log('error: ', err);
    }
    
    
}

// POST method
async function createPost() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method : 'POST',
            body : JSON.stringify({
                title : 'JAVA',
                body : 'Spring AI',
                userId : 1001
            }),
            headers : {
                'Content-Type' : 'application/json'
            }
        });

        if(!response.ok)
            throw new Error("error: failed to fetch");

        const data = await response.json();

        console.log(data);


    }
    catch(err){
        console.log('error: ', err);
    }
    
    
}

createPost();
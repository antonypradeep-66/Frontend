async function firstAPICall() {
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/-1');

        if(!response.ok)
            throw new Error(`HTTP status error: ${response.status}`);

        const data = await response.json();
        const {title, body}  = data;
        console.log(title);
        console.log("body: ", body);
    }   
    catch(error){
        console.log("failed to fetch data. error: " , error);
    }
}

firstAPICall();

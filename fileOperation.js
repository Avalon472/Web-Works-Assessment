function handleUpload(){
    const input = document.getElementById("uploadedFile")
    const file = input.files[0]

    if (file) {
        const reader = new FileReader();
        let contents = ""

        reader.onload = (e) => {
            //The console.logs aren't necessary for the final result
            //But I left them in to help demonstrate the debugging process
            contents = e.target.result;
            //console.log(contents)

            contents = contents.split('\n')[0]

            contents = contents.toLowerCase()

            //console.log(contents)

            if(contents.includes("bear")){
                console.log("The line contains the word bear")
            }
            else {
                console.log("This line does NOT contain bear")
            }
        };

        reader.readAsText(file)

    }
}
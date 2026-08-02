function generateTAC(code) {

    const lines = code.split("\n");

    let tac = [];

    let tempCount = 1;


    function newTemp() {
        return "t" + tempCount++;
    }


    lines.forEach(line => {

        let text = line.trim();


        if (text === "" || text.startsWith("//"))
            return;


        // Ignore header files
        if (text.startsWith("#include"))
            return;


        // Ignore function declaration
        if (
            text.includes("main(") ||
            text.match(/^(int|void|float|double|char)\s+\w+\s*\(/)
        )
            return;


        // Ignore braces
        if (text === "{" || text === "}")
            return;



        // Remove semicolon
        text = text.replace(";", "");



        // Function call ignore
        if (
            text.includes("printf") ||
            text.includes("scanf") ||
            text.includes("return")
        ){
            return;
        }



        // Assignment detection

        let assign = text.match(
            /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/
        );


        if(assign){


            let variable = assign[1];

            let expression = assign[2].trim();



            // Arithmetic expression

            while(
                expression.match(/[+\-*\/]/)
            ){


                let match = expression.match(
                    /([A-Za-z0-9_]+)\s*([\+\-\*\/])\s*([A-Za-z0-9_]+)/
                );


                if(!match)
                    break;



                let left = match[1];

                let operator = match[2];

                let right = match[3];


                let temp = newTemp();


                tac.push(
                    temp +
                    " = " +
                    left +
                    " " +
                    operator +
                    " " +
                    right
                );


                expression =
                expression.replace(
                    match[0],
                    temp
                );

            }



            tac.push(
                variable +
                " = " +
                expression
            );

        }


    });


    return tac.join("\n");

}
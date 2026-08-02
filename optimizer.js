function optimizeCode(code) {

    let lines = code.split("\n");

    let optimized = [];

    let variables = {};

    let usedVariables = new Set();



    // Step 1: Find used variables

    lines.forEach(line => {

        let text = line.trim();

        let matches = text.match(/[A-Za-z_][A-Za-z0-9_]*/g);

        if(matches){

            matches.forEach(word => {

                if(
                    ![
                        "int",
                        "float",
                        "double",
                        "char",
                        "return",
                        "void",
                        "if",
                        "else",
                        "while",
                        "for"
                    ].includes(word)
                ){
                    usedVariables.add(word);
                }

            });

        }

    });




    // Step 2: Optimization

    lines.forEach(line => {


        let text = line.trim();



        if(
            text === "" ||
            text.startsWith("//")
        )
            return;




        // Constant Folding

        let expression = text.match(
            /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(\d+)\s*([\+\-\*\/])\s*(\d+);?$/
        );



        if(expression){


            let variable = expression[1];

            let num1 = Number(expression[2]);

            let operator = expression[3];

            let num2 = Number(expression[4]);

            let result;



            switch(operator){

                case "+":
                    result = num1 + num2;
                    break;

                case "-":
                    result = num1 - num2;
                    break;

                case "*":
                    result = num1 * num2;
                    break;

                case "/":
                    result = num1 / num2;
                    break;

            }


            variables[variable] = result;


            optimized.push(
                variable + " = " + result + ";"
            );


            return;

        }





        // Constant Propagation

        let assign = text.match(
            /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+);?$/
        );


        if(assign){


            let variable = assign[1];

            let value = assign[2];


            Object.keys(variables).forEach(v=>{

                value = value.replace(
                    new RegExp("\\b"+v+"\\b","g"),
                    variables[v]
                );

            });



            // Recalculate expression

            try{

                if(
                    /^[0-9+\-*/\s]+$/.test(value)
                ){

                    value = eval(value);

                }

            }
            catch(e){}



            variables[variable] = value;



            optimized.push(
                variable +
                " = " +
                value +
                ";"
            );


            return;

        }




        // Remove unnecessary spaces

        text = text.replace(/\s+/g," ");



        optimized.push(text);


    });



    // Step 3: Remove duplicate lines

    optimized =
    [...new Set(optimized)];



    return optimized.join("\n");

}
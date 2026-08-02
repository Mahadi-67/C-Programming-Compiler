function parser(code) {

    const lines = code.split("\n");

    let errors = [];

    let braceCount = 0;


    lines.forEach((line, index)=>{


        let text = line.trim();


        if(text === "" || text.startsWith("//"))
            return;



        // Header file

        if(text.startsWith("#include")){

            if(!text.match(/^#include\s*<.*>\s*$/)){

                errors.push(
                    "Line "+(index+1)+
                    " : Invalid header file syntax."
                );

            }

            return;

        }




        // Count braces

        for(let ch of text){

            if(ch === "{")
                braceCount++;

            if(ch === "}")
                braceCount--;

        }




        // Function declaration

        if(
            text.match(
            /^(int|void|float|double|char)\s+\w+\s*\(.*\)\s*\{?$/
            )
        ){

            return;

        }





        // Variable declaration

        if(
            text.match(
            /^(int|float|double|char)\s+\w+(\s*=\s*.+)?;$/
            )
        ){

            return;

        }





        // printf

        if(text.includes("printf")){


            if(
                !text.match(
                /^printf\s*\(.*\)\s*;$/
                )
            ){

                errors.push(
                "Line "+(index+1)+
                " : Invalid printf syntax."
                );

            }


            return;

        }




        // scanf

        if(text.includes("scanf")){


            if(
                !text.match(
                /^scanf\s*\(.*\)\s*;$/
                )
            ){

                errors.push(
                "Line "+(index+1)+
                " : Invalid scanf syntax."
                );

            }


            return;

        }




        // return

        if(text.startsWith("return")){


            if(
                !text.match(
                /^return\s+.*;$/
                )
            ){

                errors.push(
                "Line "+(index+1)+
                " : Invalid return statement."
                );

            }


            return;

        }





        // if statement

        if(
            text.startsWith("if")
        ){

            if(
                !text.match(
                /^if\s*\(.*\)\s*\{?$/
                )
            ){

                errors.push(
                "Line "+(index+1)+
                " : Invalid if syntax."
                );

            }


            return;

        }





        // while loop

        if(
            text.startsWith("while")
        ){

            if(
                !text.match(
                /^while\s*\(.*\)\s*\{?$/
                )
            ){

                errors.push(
                "Line "+(index+1)+
                " : Invalid while syntax."
                );

            }


            return;

        }





        // Assignment

        if(
            text.match(
            /^[A-Za-z_][A-Za-z0-9_]*\s*=.*;$/
            )
        ){

            return;

        }




        // Closing/opening brace

        if(
            text === "{" ||
            text === "}"
        ){

            return;

        }




        // Unknown statement

        if(
            !text.endsWith(";")
            &&
            !text.endsWith("{")
            &&
            !text.endsWith("}")
        ){

            errors.push(
                "Line "+(index+1)+
                " : Missing semicolon or invalid syntax."
            );

        }



    });





    // Bracket check

    if(braceCount !== 0){

        errors.push(
        "Error : Missing { or } bracket."
        );

    }





    if(errors.length === 0){

        return {

            success:true,

            message:
            "Parsing Successful. No Syntax Errors."

        };

    }


    else{

        return {

            success:false,

            errors:errors

        };

    }


}
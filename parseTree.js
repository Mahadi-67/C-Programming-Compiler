function generateParseTree(code) {

    const lines = code.split("\n");

    let tree = [];

    tree.push("Program");


    lines.forEach((line) => {

        let text = line.trim();


        if(text === "" || text.startsWith("//"))
            return;


        // Ignore header

        if(text.startsWith("#include"))
            return;




        // Function Declaration

        let functionMatch = text.match(
            /^(int|float|double|char|void)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\((.*?)\)\s*\{?/
        );


        if(functionMatch){

            tree.push(
                " ├── Function: " + functionMatch[2]
            );


            if(functionMatch[3].trim() !== ""){

                tree.push(
                    " │     ├── Parameters: " +
                    functionMatch[3]
                );

            }


            return;

        }





        // Variable Declaration

        let declaration = text.match(
            /^(int|float|double|char)\s+([A-Za-z_][A-Za-z0-9_]*)(\s*=\s*(.*))?;/
        );


        if(declaration){

            tree.push(
                " │     ├── Declaration"
            );

            tree.push(
                " │     │     ├── Type: " +
                declaration[1]
            );

            tree.push(
                " │     │     └── Identifier: " +
                declaration[2]
            );


            if(declaration[4]){

                tree.push(
                    " │     │           └── Value: " +
                    declaration[4]
                );

            }


            return;

        }





        // Function Call

        let call = text.match(
            /^([A-Za-z_][A-Za-z0-9_]*)\((.*?)\);/
        );


        if(call){

            tree.push(
                " │     ├── Function Call: " +
                call[1]
            );


            if(call[2].trim() !== ""){

                tree.push(
                    " │     │     └── Arguments: " +
                    call[2]
                );

            }


            return;

        }





        // Assignment

        let assignment = text.match(
            /^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*);/
        );


        if(assignment){

            tree.push(
                " │     ├── Assignment"
            );

            tree.push(
                " │     │     ├── Variable: " +
                assignment[1]
            );

            tree.push(
                " │     │     └── Expression: " +
                assignment[2]
            );


            return;

        }





        // Return Statement

        let returnStatement = text.match(
            /^return\s+(.*);/
        );


        if(returnStatement){

            tree.push(
                " │     └── Return: " +
                returnStatement[1]
            );


            return;

        }




        // Braces

        if(text === "{"){

            tree.push(
                " │     ├── Block Start"
            );

            return;

        }


        if(text === "}"){

            tree.push(
                " │     └── Block End"
            );

            return;

        }



        // Unknown

        tree.push(
            " │     └── Unknown: " + text
        );


    });


    return tree.join("\n");

}
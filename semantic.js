function semanticAnalyzer(code) {

    const lines = code.split("\n");

    let declaredVariables = [];
    let functions = [
        "printf",
        "scanf",
        "main"
    ];

    let functionParameters = {};

    let errors = [];

    let scopeStack = [[]];


    const keywords = [
        "int",
        "float",
        "double",
        "char",
        "void",
        "if",
        "else",
        "while",
        "for",
        "return"
    ];


    const declarationRegex = /^(int|float|double|char)\s+([A-Za-z_][A-Za-z0-9_]*)\s*(=\s*(.+))?\s*;/;


    const functionRegex = /^(int|float|double|char|void)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\((.*?)\)\s*\{?/;


    const assignmentRegex = /^([A-Za-z_][A-Za-z0-9_]*)\s*=/;

    const functionCallRegex = /^([A-Za-z_][A-Za-z0-9_]*)\((.*?)\);/;

    lines.forEach((line,index)=>{

        const text = line.trim();

        if(text === "" || text.startsWith("//"))
            return;

        // include ignore

        if(text.startsWith("#include"))
            return;

        // Function declaration

        const func = text.match(functionRegex);

        if(func){

            const name = func[2];

            if(!functions.includes(name)){

                if(functions.includes(name)){

                }
                else{

                    functions.push(name);

                    functionParameters[name] =
                    func[3].trim() === "" ?
                    0 :
                    func[3].split(",").length;

                }

            }
        }

        // Scope

        if(text.includes("{")){

            scopeStack.push([]);

        }

        if(text.includes("}")){

            scopeStack.pop();

        }

        // Variable declaration

        const declaration =
        text.match(declarationRegex);

        if(declaration){

            const type = declaration[1];

            const variable = declaration[2];

            if(keywords.includes(variable)){


                errors.push(
                    "Line "+(index+1)+
                    " : '"+variable+
                    "' is reserved keyword."
                );

            }

            if(declaredVariables.includes(variable)){


                errors.push(
                    "Line "+(index+1)+
                    " : Variable '"+variable+
                    "' already declared."
                );

            }
            else{

                declaredVariables.push(variable);

                if(scopeStack.length > 0){

                    scopeStack[
                        scopeStack.length-1
                    ].push(variable);

                }

            }

            // Type checking

            if(declaration[4]){


                let value =
                declaration[4].trim();

                if(
                    type==="int" &&
                    /^".*"$/.test(value)
                ){

                    errors.push(
                    "Line "+(index+1)+
                    " : Type Mismatch (string to int)"
                    );

                }

                if(
                    type==="char" &&
                    !/^'.'$/.test(value)
                ){

                    errors.push(
                    "Line "+(index+1)+
                    " : Type Mismatch (char requires single character)"
                    );

                }


            }


        }

        // Function call checking

        const call =
        text.match(functionCallRegex);

        if(call){

            const name = call[1];

            if(
                !functions.includes(name)
            ){

                errors.push(
                "Line "+(index+1)+
                " : Function '"+name+
                "' is not declared."
                );

            }
        }

        // Assignment checking

        if(!declaration){

            const assignment =
            text.match(assignmentRegex);

            if(assignment){

                const variable = assignment[1];

                let found=false;

                scopeStack.forEach(scope=>{
                    if(scope.includes(variable)){

                        found=true;

                    }
                });

                if(
                    !found &&
                    !declaredVariables.includes(variable)
                ){
                    errors.push(
                    "Line "+(index+1)+
                    " : Variable '"+variable+
                    "' is not declared."
                    );
                }
            }
        }
    });
    return errors;

}
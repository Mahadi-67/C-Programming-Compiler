function generateSymbolTable(code) {

    const lines = code.split("\n");

    let symbols = [];


    const variableRegex = /^(int|float|double|char)\s+([A-Za-z_][A-Za-z0-9_]*)\s*(=\s*(.+))?\s*;/;

    const functionRegex = /^(int|float|double|char|void)\s+([A-Za-z_][A-Za-z0-9_]*)\s*\((.*?)\)/;

    lines.forEach((line)=>{

        const text = line.trim();

        if(text === "" || text.startsWith("//"))
            return;

        // Ignore include

        if(text.startsWith("#include"))
            return;

        // Function detection
        const func =
        text.match(functionRegex);

        if(func){

            symbols.push({
                name: func[2],
                dataType: "FUNCTION",
                value: func[3].trim()==="" 
                ? "-"
                : func[3]

            });

        }

        // Variable detection

        const variable =
        text.match(variableRegex);

        if(variable){

            symbols.push({
                name: variable[2],
                dataType: variable[1],
                value: variable[4]
                ? variable[4]
                : "-"

            });
        }

        // Built-in functions

        if(text.includes("printf")){

            symbols.push({
                name:"printf",
                dataType:"BUILT-IN FUNCTION",
                value:"-"
            });


        }

        if(text.includes("scanf")){


            symbols.push({
                name:"scanf",
                dataType:"BUILT-IN FUNCTION",
                value:"-"
            });


        }

    });

    return symbols;

}
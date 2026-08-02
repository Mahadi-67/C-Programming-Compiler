function lexer(code) {

    let tokens = [];

    let i = 0;


    const keywords = [
        "int",
        "float",
        "double",
        "char",
        "void",
        "return",
        "if",
        "else",
        "while",
        "for",
        "main"
    ];



    while(i < code.length) {


        let ch = code[i];



        // Space ignore

        if(/\s/.test(ch)){

            i++;
            continue;

        }




        // Single line comment

        if(
            ch === "/" &&
            code[i+1] === "/"
        ){

            while(
                i < code.length &&
                code[i] !== "\n"
            ){

                i++;

            }

            continue;

        }





        // Header include

        if(ch === "#"){

            let value = "";

            while(
                i < code.length &&
                code[i] !== "\n"
            ){

                value += code[i];
                i++;

            }


            tokens.push({

                type:"HEADER",

                value:value

            });


            continue;

        }





        // String

        if(ch === '"'){


            let value = "";

            value += ch;

            i++;


            while(
                i < code.length &&
                code[i] !== '"'
            ){

                value += code[i];

                i++;

            }


            value += '"';

            i++;


            tokens.push({

                type:"STRING",

                value:value

            });


            continue;

        }





        // Character

        if(ch === "'"){


            let value = "";

            value += ch;

            i++;


            while(
                i < code.length &&
                code[i] !== "'"
            ){

                value += code[i];

                i++;

            }


            value += "'";

            i++;


            tokens.push({

                type:"CHAR",

                value:value

            });


            continue;

        }





        // Number

        if(/[0-9]/.test(ch)){


            let value = "";


            while(
                i < code.length &&
                /[0-9.]/.test(code[i])
            ){

                value += code[i];

                i++;

            }



            if(value.includes(".")){


                tokens.push({

                    type:"FLOAT",

                    value:value

                });


            }

            else{


                tokens.push({

                    type:"NUMBER",

                    value:value

                });


            }


            continue;

        }





        // Identifier / Keyword

        if(/[A-Za-z_]/.test(ch)){


            let value = "";


            while(
                i < code.length &&
                /[A-Za-z0-9_]/.test(code[i])
            ){

                value += code[i];

                i++;

            }




            if(
                keywords.includes(value)
            ){


                tokens.push({

                    type:"KEYWORD",

                    value:value

                });


            }

            else{


                tokens.push({

                    type:"IDENTIFIER",

                    value:value

                });


            }


            continue;

        }





        // Two character operators

        let twoChar =
        code.substring(i,i+2);



        if(
            [
                "==",
                "!=",
                "<=",
                ">=",
                "++",
                "--",
                "&&",
                "||"
            ].includes(twoChar)
        ){


            tokens.push({

                type:"OPERATOR",

                value:twoChar

            });


            i += 2;

            continue;

        }





        // Single operators


if(
            [
                "+",
                "-",
                "*",
                "/",
                "=",
                "<",
                ">",
                "%"
            ].includes(ch)
        ){


            tokens.push({

                type:"OPERATOR",

                value:ch

            });


            i++;

            continue;

        }





        // Symbols

        if(
            [
                "{",
                "}",
                "(",
                ")",
                "[",
                "]",
                ";",
                ",",
                "&"
            ].includes(ch)
        ){


            tokens.push({

                type:"SYMBOL",

                value:ch

            });


            i++;

            continue;

        }





        // Unknown character

        tokens.push({

            type:"UNKNOWN",

            value:ch

        });


        i++;

    }



    return tokens;

}
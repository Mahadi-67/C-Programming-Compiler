function analyzeCode() {

    const code = document.getElementById("codeInput").value;

    const tokens = lexer(code);

    let output = "";

    tokens.forEach((token, index) => {

        output += `
<tr>
<td>${index + 1}</td>
<td>${token.type}</td>
<td>${token.value}</td>
</tr>
`;

    });

    document.getElementById("tokens").innerHTML = output;

    const result = parser(code);

    if (result.success) {
        document.getElementById("parserResult").innerHTML = result.message;
        document.getElementById("errors").innerHTML = "No Syntax Errors.";
    } else {
        document.getElementById("parserResult").innerHTML = "Syntax Error Found.";
        document.getElementById("errors").innerHTML = result.errors.join("<br>");
    }

    const semanticErrors = semanticAnalyzer(code);

        if (semanticErrors.length > 0) {
            document.getElementById("errors").innerHTML +=
            "<br><br><b>Semantic Errors:</b><br>" +
            semanticErrors.join("<br>");
        }

    const tree = generateParseTree(code);
    document.getElementById("parseTree").innerHTML = tree;

    const symbols = generateSymbolTable(code);

    let symbolOutput = "";
    
    symbols.forEach((symbol, index) => {
    
        symbolOutput += `
    <tr>
    <td>${index + 1}</td>
    <td>${symbol.name}</td>
    <td>${symbol.dataType}</td>
    <td>${symbol.value}</td>
    </tr>
    `;
    
    });
    
    document.getElementById("symbolTable").innerHTML = symbolOutput;

    const totalLines = code
    .split("\n")
    .filter(line => line.trim() !== "").length;

    const totalTokens = tokens.length;

    const totalKeywords =
    tokens.filter(t => t.type === "KEYWORD").length;

    const totalIdentifiers =
    tokens.filter(t => t.type === "IDENTIFIER").length;

    const totalNumbers =
    tokens.filter(t =>
        t.type === "NUMBER" || t.type === "FLOAT"
    ).length;

    const totalErrors =
    (result.success ? 0 : result.errors.length) +
    semanticErrors.length;

document.getElementById("totalLines").innerHTML = totalLines;
document.getElementById("totalTokens").innerHTML = totalTokens;
document.getElementById("totalKeywords").innerHTML = totalKeywords;
document.getElementById("totalIdentifiers").innerHTML = totalIdentifiers;
document.getElementById("totalNumbers").innerHTML = totalNumbers;
document.getElementById("totalErrors").innerHTML = totalErrors;

const tac = generateTAC(code);

document.getElementById("tacCode").innerHTML = tac;

const optimized = optimizeCode(code);

document.getElementById("optimizedCode").innerHTML = optimized;

}

function clearAll() {

    document.getElementById("codeInput").value = "";
    document.getElementById("tokens").innerHTML = "";
    document.getElementById("parserResult").innerHTML = "";
    document.getElementById("parseTree").innerHTML = "";
    document.getElementById("symbolTable").innerHTML = "";
    document.getElementById("errors").innerHTML = "";
    document.getElementById("tacCode").innerHTML = "";
    document.getElementById("optimizedCode").innerHTML = "";

    document.getElementById("totalLines").innerHTML = "0";
    document.getElementById("totalTokens").innerHTML = "0";
    document.getElementById("totalKeywords").innerHTML = "0";
    document.getElementById("totalIdentifiers").innerHTML = "0";
    document.getElementById("totalNumbers").innerHTML = "0";
    document.getElementById("totalErrors").innerHTML = "0";

}
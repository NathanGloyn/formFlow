function addNode() {

    const name = document.getElementById('newItemName').value;
    addRuleToTable(name);

    document.getElementById("newItemName").value="";
}

function addNodeKeyPress(event) {
    if (event.key === "Enter") {
        // Cancel the default action, if needed
        event.preventDefault();
        // Trigger the button element with a click
        addNode();
    }
}

function addRuleToTable(name){

    const ruleTable = document.getElementById("ruleItems");
    const row = ruleTable.insertRow(-1);
    row.insertCell().textContent = name;
}



module.exports = { addNode, addNodeKeyPress }
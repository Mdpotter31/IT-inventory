const prompt = require("prompt-sync")();
const inventoryarray = [ 
    { 
        id: 1001, 
        name: "HP ProLiant DL380",  
        category: "server", 
        location: "Server Room A",  
        status: "active", //active, spare, decommissioned, 
        repairassignedTo: "Production", 
        purchaseDate: "2022-03-15", 
        notes: "Primary Oracle database server" 
    }
];

var numberbase = 1002

function addequipment() 
            { 
                let testname1 = prompt("Please type the name of the equipment."); 
                let testname2 = prompt("Please type the category of the equipment. i.e server, switches, workstations");
                let testname3 = prompt("Please type the location of the equipment. i.e Server Room A, Storage, Workstation Cabinet");
                let testname4 = prompt("Please type the status of the equipment. i.e active, spare, decommissioned");
                let testname5 = prompt("Please type the area the equipment is assigned to. i.e Production");
                let testname6 = new Date(); 
                let testname7 = prompt("Please type any notes related to the equipement.");

                 const newobject = {
                    id:  numberbase ++,
                    name: testname1,  
                    category: testname2, 
                    location: testname3,  
                    status: testname4, //active, spare, decommissioned, 
                    repairassignedTo: testname5, 
                    purchaseDate: testname6, 
                    notes: testname7 

                };   

                return newobject;
             };


while(true)
    {
        console.log("Please type the number corresponding what you would like to do.");
        console.log("1 - Add Equipment");
        console.log("2 - Remove Equipment");
        console.log("3 - Find Equipment");
        console.log("4 - Update Equipment");
        console.log("5 - list Equipment");
        console.log("6 - Inventory Summary");
        let choice = prompt("7 - Exit");
        console.log("You typed " + choice);
        
        if (choice == "1")
        {
            const result = addequipment();
            inventoryarray.push(result); 
            console.log(inventoryarray);
            console.log("Equipment Successfully Added!")
            continue;
            
        }
         if (choice == "2")
        {
            let idchoice = prompt("Please type the id number of the equipment you would like to remove.");
             let idoption = Number(idchoice);

            const found = inventoryarray.findIndex(item => item.id === idoption);

            if (found !== -1)
                {
                    console.log(idoption + " exists in the inventory");

                    let deleteid = prompt("Would you like to delete " + idoption + "? type y for confirmation");

                    if (deleteid === "y")
                    {
                        inventoryarray.splice(found, 1);
                        console.log("Deleted");
                        console.log(inventoryarray);
                        continue;
                    }

                }
                else
                {
                    console.log("ID not found in inventory")
                }
            
        }
        if (choice == "3")
{
    console.log("Find Equipment Options:");
    console.log("1 - Find by ID");
    console.log("2 - Find by Category");
    console.log("3 - Find by Status");
    console.log("4 - Search by Name");
    let findchoice = prompt("Type your choice: ");

    if (findchoice == "1")
    {
        let idchoice = Number(prompt("Enter the ID to search for: "));
        const found = inventoryarray.find(item => item.id === idchoice);
        if (found)
            console.table([found]);
        else
            console.log("Item not found.");
    }
    else if (findchoice == "2")
    {
        let categorychoice = prompt("Enter category to search for: ");
        const results = inventoryarray.filter(item => item.category === categorychoice);
        if (results.length > 0)
            console.table(results);
        else
            console.log("No items found in this category.");
    }
    else if (findchoice == "3")
    {
        let statuschoice = prompt("Enter status to search for: ");
        const results = inventoryarray.filter(item => item.status === statuschoice);
        if (results.length > 0)
            console.table(results);
        else
            console.log("No items found with this status.");
    }
    else if (findchoice == "4")
    {
        let namechoice = prompt("Enter part of the name to search for: ").toLowerCase();
        const results = inventoryarray.filter(item => item.name.toLowerCase().includes(namechoice));
        if (results.length > 0)
            console.table(results);
        else
            console.log("No items found matching this name.");
    }
    else
    {
        console.log("Invalid option.");
    }
}

if (choice == "4")
{
    let idchoice = Number(prompt("Enter the ID of the equipment to update: "));
    const foundIndex = inventoryarray.findIndex(item => item.id === idchoice);

    if (foundIndex !== -1)
    {
        let field = prompt("Enter the field to update (name, category, location, status, repairassignedTo, notes): ");
        if (field === "purchaseDate")
            console.log("Cannot update purchaseDate.");
        else if (inventoryarray[foundIndex].hasOwnProperty(field))
        {
            let newvalue = prompt("Enter the new value for " + field + ": ");
            inventoryarray[foundIndex][field] = newvalue;
            console.log("Updated successfully.");
            console.table([inventoryarray[foundIndex]]);
        }
        else
        {
            console.log("Invalid field.");
        }
    }
    else
    {
        console.log("Item not found.");
    }
}


          if (choice == "5")
        {
            console.log("-Inventory List-")
            console.log("If you want to view all of the inventory type 1")
            let viewchoice = prompt("If you want to view by location type 2. ")
            if (viewchoice == "1")
            {
                console.table(inventoryarray);
                continue;
            }
            if (viewchoice == "2")
            {
                 console.table(inventoryarray, ["name", "location"]);
                 continue;
            }
            else
            {
                console.log("Wrong input please  try again.");
            }
           
        }
        if (choice == "6")
        {
            console.log("-Inventory List-");
            console.table(inventoryarray, ["name", "category", "status"]);
            continue;
        }

        if (choice == "7")
            { 
                console.log("Exiting...")
                break; 
            }
        else 
            { 
                console.log("Wrong input, please try again.") 
            } 
            };

        

        
        
    

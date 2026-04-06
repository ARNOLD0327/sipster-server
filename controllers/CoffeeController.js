import Coffee from "../models/Coffee.js";
export const createCoffee=async(req,res)=>{
    try {
         const coffee= await Coffee.create(req.body);
            res.status(201).json({message:"Coffee data stored successfully",data:coffee});
    }
    catch(err){
        console.log("the err",err);
        res.status(500).json({message:"Failed to create coffee"});
    }
}

export const getAllCoffees=async (req, res) => {
  try {
    const coffees = await Coffee.find();
    res.status(200).json(coffees);
  } catch (err) {
    console.log("error:", err);
    res.status(500).json({ message: "Failed to fetch coffee data" });
  }
}

export const deleteCoffee=async(req,res)=>{
    try{
        const{id}=req.params;
        const deletedCoffee=await Coffee.findByIdAndDelete(id);
        if(!deletedCoffee){
            return res.status(404).json({message:"Coffee not found"});
        }
        res.status(200).json({message:"Coffee deleted successfully",data:deletedCoffee});
    }
    catch(err){
        console.log("the error is",err);
        res.status(500).json({message:"Failed to delete coffee data"});
    }
}

export const findCoffeeById=async(req,res)=>{
    try{
        const{id}=req.params;
        const coffee=await Coffee.findById(id);
        if(!coffee){
            return res.status(404).json({message:"Coffee not found"});
        }
        res.status(200).json(coffee);
    }
    catch(err){
        console.log("the error is",err);
        res.status(500).json({message:"Failed to fetch coffee data"});
    }
}
export const updateCoffee=async(req,res)=>{
    try{
        const{id}=req.params;
        const updatedCoffee=await Coffee.findByIdAndUpdate(id,req.body,{new:true});
        if(!updatedCoffee){
            return res.status(404).json({message:"Coffee not found"});
        }
        res.status(200).json({message:"Coffee updated successfully",data:updatedCoffee});

    }
    catch(err){
        console.log("the error is",err);
        res.status(500).json({message:"Failed to update coffee data"});
    }
}
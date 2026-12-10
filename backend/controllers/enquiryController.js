const Enquiry = require ("../models/Enquiry");

//create a new enquiry 

const createEnquiry = async(req,res) =>{
    try{
        //get customer details from request body

        const {name,mobile,email,message} = req.body;

        //check required fields
        if(!name || !mobile || !email || !message){
            return res.status(400).json({
                success:false,
                message:"All fields are required",
            });

        }
           // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

        // Save enquiry in MongoDB
    const enquiry = await Enquiry.create({
      name,
      mobile,
      email,
      message,
    });

        // Send success response
    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully",
      data: enquiry,
    });


    }catch (error) {
    console.error("Enquiry Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while submitting enquiry",
    });
}
};

module.exports = { createEnquiry };
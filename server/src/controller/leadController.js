import { LeadSchema } from "../models/Lead.js";
import validator from 'validator';

export const createLead = async(req,res)=>{
    const {Name,Email,Phone,Company,Subject,Message}=req.body;
    try {
        if(!Name || !Email || !Phone || !Company || !Subject || !Message) return res.status(400).json({ message: "All fields are required" });
        const isEmail = validator.isEmail(Email);
        if(!isEmail) return res.status(403).json(' invalid email ');
        const leads= await LeadSchema.create({
            Name,
            Email,
            Phone,
            Company,
            Subject,
            Message
        });
        res.status(201).json('form successfully submitted!');
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server couldn't make it",error })
    }
};
export const GetAllLead = async(req,res)=>{
    try {
        const allLeads= await LeadSchema.findAll({order: [["createdAt", "DESC"]]});
        res.status(201).json(allLeads);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server couldn't make it",error })
    }
};
export const GetSingleLead = async(req,res)=>{
    const {id} = req.params;
    if(!id) return res.status(400).json({ message: "All fields are required" });
    try { 
        const SingleLeads= await LeadSchema.findByPk(id);
        if(!SingleLeads) return res.status(404).json({ message: "user Not found" });
        res.status(201).json(SingleLeads);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server couldn't make it",error })
    }
};
export const UpdateSingleLead = async(req,res)=>{
    const {id} = req.params;
    if(!id) return res.status(400).json({ message: "All fields are required" });
    try { 
        const SingleLeads= await LeadSchema.findByPk(id);
        if(!SingleLeads) return res.status(404).json({ message: "user Not found" });
        const allowedFields = [
            "Name",
            "Email",
            "Phone",
            "Company",
            "Subject",
            "Message",
            "Status"
        ];
         const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }
        await SingleLeads.update(updates);
        res.status(201).json(SingleLeads);
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server couldn't make it",error })
    }
};
export const deleteLead = async(req,res)=>{
    const {id} = req.params;
    try { 
        if(!id) return res.status(400).json({ message: "All fields are required" });
        const findLead = await LeadSchema.findByPk(id);
        if(!findLead) return res.status(400).json({ message: "Lead not found!" });
        await findLead.destroy();
        res.status(201).json('done');
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server couldn't make it",error })
    }
};

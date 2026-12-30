import { LeadSchema } from "../models/Lead.js";
import validator from 'validator';
import { userSchema } from "../models/User.js";
import { Op } from "sequelize";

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


export const assignLead = async (req, res) => {
    try {
        const { id } = req.params;
        const { AssignedTo } = req.body;

        if (!AssignedTo) {
            return res.status(400).json({
                message: "Staff user ID is required"
            });
        }

        const lead = await LeadSchema.findByPk(id);

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        const staff = await userSchema.findByPk(AssignedTo);

        if (!staff || staff.Role !== "Staff") {
            return res.status(404).json({
                message: "Staff member not found"
            });
        }

        await lead.update({ AssignedTo });

        return res.status(200).json({
            message: "Lead assigned successfully",
            lead
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to assign lead"
        });
    }
};

export const getMyLeads = async (req, res) => {
    try {
        const leads = await LeadSchema.findAll({
            where: {
                AssignedTo: req.user.Id
            },
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            count: leads.length,
            leads
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to retrieve assigned leads"
        });
    }
};
export const getSearchedLead = async (req, res) => {
    const {search, status} = req.query;
    try {
        const where={};
        if(search){
            where.Name={
                [Op.like]: `%${search}%`
            }
        }
        if(status){
            where.Status= status;
        }
        const leads = await LeadSchema.findAll({
            where,
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json(leads);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to retrieve assigned leads"
        });
    }
};

export const updateLeadStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { Status } = req.body;

        const allowedStatuses = [
            "new",
            "contacted",
            "converted"
        ];

        if (!allowedStatuses.includes(Status)) {
            return res.status(400).json({
                message: "Invalid lead status"
            });
        }

        const lead = await LeadSchema.findByPk(id);

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        const isAdmin = req.user.Role === "Admin";
        const isAssignedStaff = lead.AssignedTo === req.user.Id;

        if (!isAdmin && !isAssignedStaff) {
            return res.status(403).json({
                message: "You cannot update this lead"
            });
        }

        await lead.update({ Status });

        return res.status(200).json({
            message: "Lead status updated successfully",
            lead
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to update lead status"
        });
    }
};


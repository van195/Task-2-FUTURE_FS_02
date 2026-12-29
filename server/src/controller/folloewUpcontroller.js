
import { FollowUp } from "../models/FollowUp.js";
import { LeadSchema } from "../models/Lead.js";
import { userSchema } from "../models/User.js";

// CREATE FOLLOW-UP
export const createFollowUp = async (req, res) => {
    try {
        const { LeadId, Note } = req.body;

        if (!LeadId || !Note) {
            return res.status(400).json({
                message: "Lead ID and note are required"
            });
        }

        const lead = await LeadSchema.findByPk(LeadId);

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        // UserId comes from the authenticated JWT
        const UserId = req.user.Id;

        const followUp = await FollowUp.create({
            LeadId,
            UserId,
            Note
        });

        return res.status(201).json({
            message: "Follow-up added successfully",
            followUp
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to create follow-up"
        });
    }
};


// GET FOLLOW-UP HISTORY FOR A LEAD
export const getFollowUps = async (req, res) => {
    try {
        const { leadId } = req.params;

        const lead = await LeadSchema.findByPk(leadId);

        if (!lead) {
            return res.status(404).json({
                message: "Lead not found"
            });
        }

        const followUps = await FollowUp.findAll({
            where: { LeadId: leadId },
            include: [
                {
                    model: userSchema,
                    as: "author",
                    attributes: ["Id", "FName", "LName", "Email"]
                }
            ],
            order: [["createdAt", "DESC"]]
        });

        return res.status(200).json({
            count: followUps.length,
            followUps
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to retrieve follow-up history"
        });
    }
};

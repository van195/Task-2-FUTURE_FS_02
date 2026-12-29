import { LeadSchema } from "../models/Lead.js";
import { userSchema } from "../models/User.js";
import { Op } from "sequelize";

export const getDashboardStats = async (req, res) => {
    try {
        const totalLeads = await LeadSchema.count();

        const newLeads = await LeadSchema.count({
            where: { Status: "new" }
        });

        const contactedLeads = await LeadSchema.count({
            where: { Status: "contacted" }
        });

        const convertedLeads = await LeadSchema.count({
            where: { Status: "converted" }
        });

        const lostLeads = await LeadSchema.count({
            where: { Status: "lost" }
        });

        const assignedLeads = await LeadSchema.count({
            where: {
                AssignedTo: {
                    [Op.not]: null
                }
            }
        });

        const conversionRate = totalLeads === 0
            ? 0
            : Number(((convertedLeads / totalLeads) * 100).toFixed(2));

        return res.status(200).json({
            totalLeads,
            newLeads,
            contactedLeads,
            convertedLeads,
            lostLeads,
            assignedLeads,
            conversionRate
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Failed to retrieve dashboard statistics"
        });
    }
};
export const getStaffPerformance = async (req, res) => {
    try {
        const staff = await userSchema.findAll({
            attributes: ["Id", "FName", "LName", "Email"],
            where: {
                Role: "Staff"
            }
        });

        const performance = await Promise.all(
            staff.map(async (user) => {
                const assignedLeads = await LeadSchema.count({
                    where: {
                        AssignedTo: user.Id
                    }
                });

                const contactedLeads = await LeadSchema.count({
                    where: {
                        AssignedTo: user.Id,
                        Status: "contacted"
                    }
                });

                const convertedLeads = await LeadSchema.count({
                    where: {
                        AssignedTo: user.Id,
                        Status: "converted"
                    }
                });

                const conversionRate = assignedLeads === 0
                    ? 0
                    : Number(
                        ((convertedLeads / assignedLeads) * 100).toFixed(2)
                    );

                return {
                    staffId: user.Id,
                    name: `${user.FName} ${user.LName}`,
                    email: user.Email,
                    assignedLeads,
                    contactedLeads,
                    convertedLeads,
                    conversionRate
                };
            })
        );

        return res.status(200).json({
            count: performance.length,
            staffPerformance: performance
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to retrieve staff performance"
        });
    }
};
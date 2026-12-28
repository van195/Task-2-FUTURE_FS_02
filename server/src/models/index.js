
import { userSchema } from "./User.js";
import { LeadSchema } from "./Lead.js";
import { FollowUp } from "./FollowUp.js";

// User → FollowUps
userSchema.hasMany(FollowUp, {
    foreignKey: "UserId",
    as: "followUps"
});

FollowUp.belongsTo(userSchema, {
    foreignKey: "UserId",
    as: "author"
});

// Lead → FollowUps
LeadSchema.hasMany(FollowUp, {
    foreignKey: "LeadId",
    as: "followUps"
});

FollowUp.belongsTo(LeadSchema, {
    foreignKey: "LeadId",
    as: "lead"
});

export { userSchema, LeadSchema, FollowUp };

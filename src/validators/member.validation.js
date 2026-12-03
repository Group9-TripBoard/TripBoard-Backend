import { z } from 'zod';

// Validate a trip member role update
export const updateMemberRoleSchema = z.object({
    role: z.enum(
        ['MEMBER', 'CO_ORGANISER'],
        {
            error: 'Role must be either MEMBER or CO_ORGANISER'
        }
    )
});
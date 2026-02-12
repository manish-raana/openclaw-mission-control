import { mutation } from "./_generated/server";

export default mutation({
  args: {},
  handler: async (ctx) => {
    const tables = ["agents", "tasks", "messages", "activities", "documents", "notifications"];
    const counts: Record<string, number> = {};
    
    for (const table of tables) {
      const items = await ctx.db.query(table as any).collect();
      counts[table] = items.length;
      
      for (const item of items) {
        await ctx.db.delete(item._id);
      }
    }
    
    return counts;
  },
});

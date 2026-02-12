import { mutation } from "./_generated/server";

export default mutation({
  args: {},
  handler: async (ctx) => {
    // Clear all tables
    const tables = ["agents", "tasks", "messages", "activities", "documents", "notifications"];
    
    let totalDeleted = 0;
    
    for (const table of tables) {
      const items = await ctx.db.query(table as any).collect();
      for (const item of items) {
        await ctx.db.delete(item._id);
        totalDeleted++;
      }
      console.log(`Cleared ${items.length} items from ${table}`);
    }
    
    return {
      success: true,
      message: `Cleared ${totalDeleted} items from Mission Control`,
      deletedCounts: tables.map(async (table) => {
        const count = (await ctx.db.query(table as any).collect()).length;
        return { table, count: 0 };
      }),
    };
  },
});

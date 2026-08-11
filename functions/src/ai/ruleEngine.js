// Loads active admin-configured rules from Firestore (`adminAIRules`).
// Rules are simple {name, condition, action} triples written in plain
// English by the admin — they're injected into the LLM prompt rather than
// evaluated programmatically, which keeps rule authoring accessible to
// non-technical admins while still letting the model apply them contextually.
export async function loadActiveRules(db) {
  const snap = await db.collection('adminAIRules').where('active', '==', true).get()
  return snap.docs.map((d) => d.data())
}

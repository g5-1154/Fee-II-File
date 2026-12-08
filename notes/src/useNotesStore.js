export const useNotesStore = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('secure-notes')
    if (saved) return JSON.parse(saved)
    return []
  })
  deleteNote:async (id) => {    
    set{{error :null}}
    const{error}=await supabase.from("notes").delete().eq("id",id);

    if(error){
        set({error:error.message})
        
    }
"use client"
import { FaRegTrashAlt } from "react-icons/fa";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import { Theme } from "@/components/Theme";
import { collection, getDocs, orderBy, query, deleteDoc,doc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Fragment, useEffect, useState } from "react";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

interface ApiDoc {
    postId: string;
    title: string;
    endpoint: string;
    doc: string;
    developer?: string;
    image?: string;
    uid?: string;
    timestamp?: any; // Fixed typo to match your database query
}

export default function View() {
    const [apis, setApis] = useState<ApiDoc[]>([])
    const [Loading, setLoading] = useState(true)
    const [open, setOpen] = useState(false);
    const [search, setsearch] = useState("")


    const filter =  apis.filter( (api) =>{
        const name = api.title?.toLowerCase() || "";
        return name.includes(search.toLowerCase());
    })


  const handleClose = () => {
    setOpen(false);
  };


    const handleDelete = async (id:any) => {
  try {
    await deleteDoc(doc(db, "apis", id));
     setOpen(true);

  } catch (error) {
    console.error("Failed to delete API:", error);
  }
};


    const fetchData =  async ()=>{
        const apiArray: any = []
        try {
            const querySnapshot = await getDocs(collection(db, "apis" ));

            querySnapshot.forEach((doc)=>{
                console.log(doc.id, doc.data() );
                const apiData: object = {
                    postId: doc.id,
                    ...doc.data()
                }
                console.log(apiData);
                apiArray.push(apiData)
                
                
            })
            setApis(apiArray)
             setLoading(false)


        } catch (error) {
            
        }
    }
    fetchData()
    useEffect(()=>{
        fetchData()
    },[apis])

    // useEffect(() => {
    //     async function fetchApis() {
    //         try {
    //             const q = query(collection(db, "apis"), orderBy("timestamp", "desc"));
    //             const snapshot = await getDocs(q)
    //             const results: ApiDoc[] = snapshot.docs.map((doc) => ({
    //                 id: doc.id,
    //                 ...(doc.data() as Omit<ApiDoc, "id">),
    //             }))
    //             setApis(results)
    //         } catch (error) {
    //             console.error("error fetching apis", error);
    //         } finally {
    //             setLoading(false)
    //         }
    //     }
    //     fetchApis()
    // }, []);

    return (
        <main className="min-h-dvh bg-[#0B0F17] text-white max-md:p-4 p-8">           
            {/* Header Section */}
            <header className="mb-12 max-w-4xl space-y-2">
                <span className="text-xs font-mono tracking-widest uppercase" style={{ color: Theme.lightGreen }}>
                    // CENTRAL_REGISTRY
                </span>
                <h1 className="text-2xl md:text-4xl font-bold tracking-tight">
                    Discover, Test, and Integrate Production-Ready APIs Instantly
                </h1>
                <p className="text-gray-400 font-light text-sm md:text-base">
                    Browse through community-submitted endpoints or securely manage your active data pipelines.
                </p>
            </header>

             <div>
                <div>
                    <label htmlFor="search">Search</label>
                    <input type="text"
                    id="search"
                    placeholder="search Apis"
                    value={search}
                    onChange={(e)=> setsearch(e.target.value)}

                    />
                </div>
            </div>

            {/* Grid Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Fixed Conditional Logic */}
                {Loading ? (
                    <p className="text-gray-500 animate-pulse col-span-full">Loading APIs.....</p>
                ) : apis.length === 0 ? (
                    <p className="text-gray-500 col-span-full">No APIs Published yet. Be the first to Publish one.</p>
                ) : (
                    filter.map((api,i) => (
                        <div 
                            key={i} 
                            className="bg-white/[0.02] border border-white/5 rounded-md p-5 flex flex-col justify-between space-y-5 hover:border-white/10 transition-all duration-300 shadow-xl backdrop-blur-sm group"
                        >
                            {/* Top Tier: Avatar & Delete */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <img 
                                        src={api.image || "/logo.png"} // Fixed typo .pgn to .png
                                        alt={api.developer || "Publisher"} 
                                        className="w-8 h-8 rounded-full bg-neutral-800 object-cover border border-neutral-700"
                                    />
                                    <div>
                                        <h2 className="text-sm font-medium text-white leading-tight">
                                            {api.developer || "Unknown Developer"}
                                        </h2>
                                        <p className="text-[10px] text-neutral-400 font-light uppercase tracking-wider">
                                            Publisher
                                        </p>
                                    </div>
                                </div>
                                    <Fragment>
                                <button  
                                  onClick={() => handleDelete(api.postId)}
                                 className="p-2 text-neutral-400 hover:text-red-400 hover:bg-red-500/10 rounded-sm transition-all duration-300">
                                    <FaRegTrashAlt className="text-sm" />
                                </button>
                                <Dialog
                                    open={open}
                                    onClose={handleClose}
                                    aria-labelledby="alert-dialog-title"
                                    aria-describedby="alert-dialog-description"
                                    role="alertdialog"
                                >
                                    <DialogTitle id="alert-dialog-title">
                                    {"Use Google's location service?"}
                                    </DialogTitle>
                                    <DialogContent>
                                    <DialogContentText id="alert-dialog-description">
                                        Are you sure you want to delete this api
                                    </DialogContentText>
                                    </DialogContent>
                                    <DialogActions>
                                    <button onClick={handleClose} autoFocus>
                                        Disagree
                                    </button>
                                    <button onClick={handleClose}>Agree</button>
                                    </DialogActions>
                                </Dialog>
                                </Fragment>
                            
                            </div>
                            
                            {/* Middle Tier: Content */}
                            <div className="space-y-2">
                                <h3 className="font-semibold text-lg text-neutral-100 group-hover:text-white transition-colors line-clamp-1">
                                    {api.title}
                                </h3>
                                <div className="space-y-1.5">
                                    <span className="text-[10px] uppercase font-semibold tracking-wider block" style={{ color: Theme.lightGreen }}>
                                        Documentation
                                    </span>
                                    <p className="text-sm font-light text-neutral-400 line-clamp-3 leading-relaxed">
                                        {api.doc}
                                    </p>
                                </div>
                            </div>
                            
                            {/* Bottom Tier: Date & Button */}
                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <p className="text-xs text-neutral-500 font-mono">
                                    {/* Safely convert Firestore timestamp to a readable date */}
                                    {api.timestamp?.toDate?.().toLocaleDateString() || "Unknown"}
                                </p>
                                <Link
                                    href={`/view/${api.postId}` || "#" }
                                    style={{ backgroundColor: Theme.darkGreen }}
                                    className="text-white flex items-center gap-1.5 rounded-sm px-4 py-1.5 text-xs font-medium hover:opacity-90 transition-all duration-200 group/btn"
                                >
                                    View doc
                                    <GoArrowUpRight className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </section>
        </main>
    );
}
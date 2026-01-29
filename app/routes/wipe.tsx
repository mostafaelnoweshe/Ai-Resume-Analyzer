import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import '../app.css'

const WipeApp = () => {
    const { auth, isLoading, error, clearError, fs, ai, kv } = usePuterStore();
    const navigate = useNavigate();
    const [files, setFiles] = useState<FSItem[]>([]);
    const [isDeleting, setIsDeleting] = useState(false);

    const loadFiles = async () => {
        const files = (await fs.readDir("./")) as FSItem[];
        setFiles(files);
    };

    useEffect(() => {
        loadFiles();
    }, []);

    useEffect(() => {
        if (!isLoading && !auth.isAuthenticated) {
            navigate("/auth?next=/wipe");
        }
    }, [isLoading]);

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            files.forEach(async (file) => {
                await fs.delete(file.path);
            });
            await kv.flush();
            setTimeout(() => {
                loadFiles();
                setIsDeleting(false);
            }, 1000);
        } catch (err) {
            console.error('Error deleting files:', err);
            setIsDeleting(false);
        }
    };

    if (isLoading) {
        return (
            <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
                <Navbar />
                <section className="main-section">
                    <div className="flex justify-center items-center flex-col loading">
                        <img src="/images/resume-scan-2.gif" className="w-[200px]" alt="Loading..." />
                    </div>
                </section>
            </main>
        );
    }

    if (error) {
        return (
            <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
                <Navbar />
                <section className="main-section">
                    <div className="text-center">
                        <h2 className="text-red-600 text-2xl font-semibold">Error</h2>
                        <p className="text-gray-600 mt-4">{error}</p>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover min-h-screen">
            <Navbar />
            <section className="main-section">
                <div className="page-heading">
                    <h1>Clear Application Data</h1>
                    <p>Remove all stored files and data from your account. This action cannot be undone.</p>
                </div>

                <div className="flex flex-col items-center gap-6 w-full max-w-2xl">
                    <div className="w-full bg-white rounded-xl shadow-lg p-8">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Stored Files</h2>
                        
                        {files.length === 0 ? (
                            <div className="text-center py-8">
                                <p className="text-gray-500 text-lg">No files stored</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3 mb-6">
                                {files.map((file) => (
                                    <div 
                                        key={file.id} 
                                        className="flex flex-row gap-4 items-center p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-800">{file.name}</p>
                                            <p className="text-sm text-gray-500">
                                                {file.is_dir ? 'Folder' : 'File'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
                            <p className="text-amber-900 text-sm font-medium">
                                ⚠️ Warning: This will permanently delete all files and clear all data. This action cannot be undone.
                            </p>
                        </div>

                        <button
                            onClick={handleDelete}
                            disabled={isDeleting}
                            className={`primary-button font-semibold transition-all duration-300 ${
                                isDeleting 
                                    ? 'opacity-50 cursor-not-allowed' 
                                    : 'hover:primary-gradient-hover'
                            }`}
                        >
                            {isDeleting ? 'Clearing Data...' : 'Clear All Data'}
                        </button>
                    </div>

                    <div className="text-center text-gray-600">
                        <p>Authenticated as: <span className="font-semibold text-gray-800">{auth.user?.username}</span></p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default WipeApp;
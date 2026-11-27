import { Award, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';

type Certificate = {
    id: number;
    title: string;
    issuer: string;
    date: string;
    image: string;
    verifyLink?: string;
};

const certificates: Certificate[] = [
        {
            id: 11,
            title: "AWS Academy Graduate - Cloud Foundations",
            issuer: "Amazon Web Services (AWS Academy)",
            date: "2026",
            image: "/assets/certificates/aws-cloud-practitioner.png",
            verifyLink: "https://www.credly.com/badges/c97461d2-56d6-4125-b438-eb6f6560642d/public_url",

        },
    {
        id: 1,
        title: "Introduction to Internet of Things",
        issuer: "NPTEL",
        date: "Oct 2025",
        image: "/assets/certificates/nptel_iot.jpeg",
    },
    {
        id: 2,
        title: "The Complete Python BootCamp",
        issuer: "Udemy",
        date: "Feb 2024",
        image: "https://udemy-certificate.s3.amazonaws.com/image/UC-70c38c86-33dc-4e34-8235-9c28427e94e6.jpg?v=1707680775000",
        verifyLink: "https://www.udemy.com/certificate/UC-70c38c86-33dc-4e34-8235-9c28427e94e6/",
    },
    {
        id: 3,
        title: "Interpersonal Communication For Engineering Leaders",
        issuer: "Rice University (Coursera)",
        date: "Mar 2026",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~K66BI8DU6UJX/CERTIFICATE_LANDING_PAGE~K66BI8DU6UJX.jpeg",
        verifyLink: "https://www.coursera.org/account/accomplishments/certificate/K66BI8DU6UJX"
    },
    {
        id: 4,
        title: "Packet Switching Networks and Algorithms",
        issuer: "University of Colorado System (Coursera)",
        date: "Oct 2024",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~GUG8D479U2UQ/CERTIFICATE_LANDING_PAGE~GUG8D479U2UQ.jpeg",
        verifyLink: "https://www.coursera.org/account/accomplishments/certificate/GUG8D479U2UQ",
    },
    {
        id: 5,
        title: "Peer-to-Peer Protocols and Local Area Networks",
        issuer: "University of Colorado System (Coursera)",
        date: "Oct 2024",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~UFKJFRQMZI85/CERTIFICATE_LANDING_PAGE~UFKJFRQMZI85.jpeg",
        verifyLink: "https://coursera.org/verify/UFKJFRQMZI85",
    },
    {
        id: 6,
        title: "Digital Systems: From Logic Gates to Processors",
        issuer: "Universitat Autònoma de Barcelona (Coursera)",
        date: "Oct 2024",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~AQV5ALO1NA3K/CERTIFICATE_LANDING_PAGE~AQV5ALO1NA3K.jpeg",
        verifyLink: "https://www.coursera.org/account/accomplishments/certificate/AQV5ALO1NA3K",
    },
    {
        id: 7,
        title: "Introduction to Hardware and Operating Systems",
        issuer: "IBM (Coursera)",
        date: "Sep 2024",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~UTZ62IKULWB4/CERTIFICATE_LANDING_PAGE~UTZ62IKULWB4.jpeg",
        verifyLink: "https://www.coursera.org/account/accomplishments/certificate/UTZ62IKULWB4",
    },
    {
        id: 8,
        title: "Fundamentals of Network Communication",
        issuer: "University of Colorado System (Coursera)",
        date: "Sep 2024",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~4CPVCMZIJO96/CERTIFICATE_LANDING_PAGE~4CPVCMZIJO96.jpeg",
        verifyLink: "https://www.coursera.org/account/accomplishments/certificate/4CPVCMZIJO96",
    },
    {
        id: 9,
        title: "The Bits and Bytes of Computer Networking",
        issuer: "Google (Coursera)",
        date: "Sep 2024",
        image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~XS0XKOD0TEXQ/CERTIFICATE_LANDING_PAGE~XS0XKOD0TEXQ.jpeg",
        verifyLink: "https://www.coursera.org/account/accomplishments/certificate/XS0XKOD0TEXQ",
    },
    {
        id: 10,
        title: "Java Course",
        issuer: "DevTown",
        date: "Jan 2026",
        image: "/assets/certificates/java_course_devtown.jpeg",
    },
];

export function Certifications() {
    const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

    return (
        <main className="flex-1 overflow-auto bg-white dark:bg-gray-900">
            <div className="max-w-[1000px] mx-auto px-6 py-6">
                <div className="mb-6">
                    <h1 className="text-3xl mb-2 text-gray-900 dark:text-white">Certifications</h1>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Professional certificates and courses completed
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {certificates.map((cert) => (
                        <div
                            key={cert.id}
                            onClick={() => setSelectedCertificate(cert)}
                            className="group cursor-pointer border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:border-purple-500 dark:hover:border-purple-400 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800"
                        >
                            <div className="relative h-40 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    onError={(e) => {
                                        e.currentTarget.src = 'https://via.placeholder.com/400x200?text=Certificate';
                                    }}
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                                    <span className="bg-white dark:bg-gray-800 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        View Certificate
                                    </span>
                                </div>
                            </div>

                            <div className="p-4">
                                <h3 className="text-base font-bold mb-1 line-clamp-2 text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                                    {cert.title}
                                </h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                                    {cert.issuer}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-500 dark:text-gray-500 font-mono">
                                        {cert.date}
                                    </span>
                                    {cert.verifyLink && (
                                            <a
                                            href={cert.verifyLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
                                            title="Verify Certificate"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedCertificate && (
                <div
                    className="fixed inset-0 backdrop-blur-[4px] flex items-center justify-center p-4 z-50"
                    onClick={() => setSelectedCertificate(null)}
                >
                    <div
                        className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full relative shadow-2xl border border-gray-200 dark:border-gray-700"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setSelectedCertificate(null)}
                            className="absolute top-4 left-4 w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-all z-10 shadow-md flex items-center justify-center"
                        >
                            <X className="w-2 h-2 text-white" strokeWidth={3} />
                        </button>

                        <div className="p-6">
                            <div className="mb-4 pl-6">
                                <h2 className="text-xl font-bold mb-1 text-gray-900 dark:text-white">{selectedCertificate.title}</h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400">{selectedCertificate.issuer} • {selectedCertificate.date}</p>
                            </div>

                            <img
                                src={selectedCertificate.image}
                                alt={selectedCertificate.title}
                                className="w-full h-auto rounded-xl border border-gray-200 dark:border-gray-700"
                                onError={(e) => {
                                    e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Certificate+Image';
                                }}
                            />

                            {selectedCertificate.verifyLink && (
                                <div className="mt-4 flex justify-center">
                                    <a
                                        href={selectedCertificate.verifyLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all duration-300 text-sm"
                                    >
                                        <ExternalLink className="w-4 h-4" />
                                        Verify Certificate
                                    </a>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
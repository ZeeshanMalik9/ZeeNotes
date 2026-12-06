import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaComments } from 'react-icons/fa';

const LinkBlock = ({ title, description, links = [] }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="mb-12 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border border-emerald-200 dark:border-emerald-700/50 p-6 md:p-8 shadow-lg"
        >
            <div className="flex items-start gap-4 mb-5">
                <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <FaComments className="text-2xl" />
                </div>
                <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                        {title || 'Learn on ChatGPT'}
                    </h3>
                    {description && (
                        <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mt-1">
                            {description}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap gap-3">
                {links.map((item, idx) => (
                    <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 text-white font-semibold text-sm md:text-base shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
                    >
                        <span>{item.label || 'Open ChatGPT Guide'}</span>
                        <FaExternalLinkAlt className="text-xs opacity-90" />
                    </a>
                ))}
            </div>
        </motion.div>
    );
};

export default LinkBlock;

import { ArrowUpIcon } from "lucide-react";
import React from "react";

const Footer = () => {
        return (
                <footer className="py-12 px-4  relative border-t border-border mt-12 pt-8 flex flex-wrap">
                         <div className="flex flex-row-reverse justify-start items-end w-full">
                        <a href="#hero" className="p-2 rounded-full bg-primary hover:bg-primary/80 transition-colors">
                                <ArrowUpIcon />
                        </a>
                      </div>
                        <p className="text-center w-full">
                              
                              
                                &copy; {new Date().getFullYear()} Nguyen Tan Phat. All rights reserved.
                        </p>

                     
                </footer>
                
        );
};

export default Footer;

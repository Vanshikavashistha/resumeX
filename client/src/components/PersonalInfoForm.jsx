import React from 'react';
import { BriefcaseIcon, Globe, Linkedin, Mail, MapPin, Phone, User } from 'lucide-react';

function PersonalInfoForm({ data, onChange, removeBackground, setRemoveBackground }) {

    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value });
    };

    // Calculate the translation value based on the state (Fixes the sliding animation)
    const thumbTransform = removeBackground ? 'translateX(1rem)' : 'translateX(0)';

    const fields =[
        {key:"full_name", label:"Full Name", icon:User, type:"text", required: true, placeholder: "Enter your full name"},
        {key:"email", label:"Email Address", icon:Mail, type:"email", required: true, placeholder: "Enter your email address"},
        // Added placeholder to match the style of the target image
        {key:"phone", label:"Phone Number", type:"tel",icon:Phone, required: true, placeholder: "Enter your phone number"}, 
        {key:"location", label:"Location", icon:MapPin, type:"text", required: true, placeholder: "Enter your location"},
        {key:"profession", label:"Profession", icon:BriefcaseIcon, type:"text", placeholder: "Enter your profession"},
        {key:"linkedin", label:"LinkedIn Profile", icon:Linkedin, type:"url", placeholder: "linkedin.com/in/username"},
        {key:"website", label:"Personal Website Url", icon:Globe, type:"url", placeholder: "https://www.yourwebsite.com"},
    ]

    return (
        <div className="space-y-6"> {/* Added spacing between sections */}
            <div>
                <h3 className='text-lg font-semibold text-gray-900'>Personal Information</h3>
                <p className='text-sm text-gray-600'>Get Started with the personal information</p>
                
                {/* Image Upload and Toggle - Corrected Horizontal Alignment */}
                <div className='flex items-center gap-6'>
                    <label className="cursor-pointer">
                        {data.image ? (
                            <img 
                                src={typeof data.image === 'string' ? data.image : URL.createObjectURL(data.image)} 
                                alt="user-image" 
                                className='w-16 h-16 rounded-full object-cover mt-5 ring ring-slate-300 hover:opacity-80 transition-opacity' 
                            />
                        ) : (
                            // Placeholder style change to match the target's subtle design
                            <div className='inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-700 transition-colors'>
                                <User className='size-10 p-2.5 border border-gray-300 bg-gray-50 rounded-full' /> Upload User Image
                            </div>
                        )}
                        <input 
                            type="file" 
                            accept='image/jpeg,image/png' 
                            className='hidden' 
                            onChange={(e) => handleChange("image", e.target.files[0])} 
                        />
                    </label>

                    {/* Remove Background Toggle (Now guaranteed to slide) */}
                    {typeof data.image === 'object' && (
                        <div className='flex flex-col gap-1 text-sm pt-4'>
                            <p className="font-medium text-gray-700">Remove Background</p>
                            
                            <label className='relative inline-flex items-center cursor-pointer text-gray-900'>
                                <input
                                    type="checkbox"
                                    className="sr-only" 
                                    onChange={() => setRemoveBackground(prev => !prev)}
                                    checked={removeBackground}
                                />
                                <div className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${removeBackground ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                                    <span 
                                        className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out shadow-sm'
                                        style={{ transform: thumbTransform }}
                                    ></span>
                                </div>
                            </label>
                        </div>
                    )}
                </div>
                
                {/* Dynamic Fields with Icon Inside Input */}
                {fields.map((field)=>{
                    const Icon = field.icon;
                    return(
                        <div key={field.key} className='space-y-1 mt-5'>
                            {/* Label is now simpler, without the icon */}
                            <label className='text-sm font-medium text-gray-900'>
                                {field.label}
                                {field.required && <span className='text-red-500 ml-0.5'>*</span>}
                            </label>
                            
                            {/* Input Wrapper: Relative container for absolute positioning of the icon */}
                            <div className="relative">
                                {/* Icon positioned absolutely inside the input area */}
                                <Icon className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                
                                <input 
                                    type={field.type} 
                                    value={data[field.key]||""} 
                                    onChange={(e)=>handleChange(field.key, e.target.value)} 
                                    // Padded left (pl-10) to make space for the icon (size-4 = 1rem, + margin)
                                    // Fixed typo 'round-lg' to 'rounded-lg' and improved focus color
                                    className='w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors text-sm shadow-sm' 
                                    placeholder={field.placeholder} 
                                    required={field.required} 
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default PersonalInfoForm
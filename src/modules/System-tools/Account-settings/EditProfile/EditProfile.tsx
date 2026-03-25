"use client";

import Button from "@components/Button";
import InputFilter from "@components/InputFilter";
import InputWithValue from "@components/InputWithValue";
import { useState } from "react";
import { defaultUserData, userEditInputFields } from "./config/constants";
import { FormDataType } from "./config/types";
import MiniNavbar from "@widgets/Navbar/MiniNavbar";
import { icons } from "@libs/Icons";


export default function EditProfile() {
    const [formData, setFormData] = useState<FormDataType>(defaultUserData);

    const [confirmDelete, setConfirmDelete] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name as keyof FormDataType]: value, // ✅ safe and typed
        }));
    };


    // const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    //     const file = e.target.files?.[0];
    // };



    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Saved:", formData);
    };

    const handleDeactivate = (e: React.FormEvent) => {
        e.preventDefault();
        if (confirmDelete) {
            console.log("Account deactivated!");
        } else {
            alert("Please confirm deactivation");
        }
    };


    const tableCategories = [
        { name: "All Parts", icon: icons.delivery },
        { name: "Available Stock", },
        { name: "Rented Parts", },
        { name: "Delivered Parts", },
        { name: "Returned Parts", },
        { name: "Damaged Parts", },
        { name: "Pending Approval" },
    ];

    const handleTabChange = (tab: string) => {
        console.log("Switched to:", tab);
        // You can set state here to load specific data in the table
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-6">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Tabs */}
                <MiniNavbar
                    categories={tableCategories}
                    defaultActive="All Parts"
                    onTabChange={handleTabChange}
                />

                {/* Account Section */}
                <div className="bg-white shadow rounded-xl p-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b">
                        <div className="relative w-24 h-24">
                            <img
                                src="../../../../assets/user.jpg"
                                alt="User avatar"
                                className="object-cover rounded-lg"
                            />
                        </div>
                        <div>
                            <label className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">
                                Upload new photo
                                <input
                                    type="file"
                                    hidden
                                    accept="image/png, image/jpeg"
                                // onChange={handleUpload}
                                />
                            </label>
                            <p className="text-sm text-gray-400 mt-2">
                                Allowed JPG, GIF or PNG. Max size 800K.
                            </p>
                        </div>
                    </div>

                    {/* Account Info Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5"
                    >
                        {userEditInputFields.map(([name, label]) => (
                            <InputWithValue
                                key={name}
                                labelName={label}
                                inputName={name}
                                value={formData[name]}
                                onChange={handleChange}
                            />
                        ))}



                        {/* Language */}
                        <InputFilter
                            label="Language"
                            inputName="language"
                            value={formData.language}
                            onChange={handleChange}
                            Filter={[
                                { label: "English", value: "en" },
                                { label: "French", value: "fr" },
                                { label: "German", value: "de" },
                                { label: "Portuguese", value: "pt" },
                            ]}
                            placeholder="Select Language"
                        />




                        {/* Buttons */}
                        <div className="col-span-2 flex gap-3 mt-4">
                            <Button primary type="submit">
                                Save changes
                            </Button>
                            <Button secondary type="reset">
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>

                {/* Delete Account Section */}
                <div className="bg-white shadow rounded-xl p-6">
                    <h5 className="text-lg font-semibold mb-3">Delete Account</h5>
                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
                        <h6 className="font-semibold text-yellow-800">
                            Are you sure you want to delete your account?
                        </h6>
                        <p className="text-sm text-yellow-700">
                            Once deleted, there’s no going back.
                        </p>
                    </div>
                    <form onSubmit={handleDeactivate}>
                        <label className="flex items-center gap-2 mb-4">
                            <input
                                type="checkbox"
                                checked={confirmDelete}
                                onChange={() => setConfirmDelete(!confirmDelete)}
                                className="w-4 h-4 text-red-600 border-gray-300 rounded"
                            />
                            <span className="text-gray-700 text-sm">
                                I confirm my account deactivation
                            </span>
                        </label>
                        <Button danger className=" !bg-red-600" type="submit">
                            Deactivate Account
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}

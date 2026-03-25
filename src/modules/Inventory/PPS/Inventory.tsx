import React, { useState } from "react";
import { dataLayout, columns, users } from "./constants";
import TableComponent from 'react-table-plus';
// import TableComponent from 'react-table-plus';
import { useNavigate } from "react-router-dom";

const DashboardTable = () => {
    const [selectedRows, setSelectedRows] = useState<number[]>([]);
    const navigate = useNavigate();
    const handleDelete = (id: number | string) => {
        alert(`this item will be detated ${id}`)
        console.log("seleted rows", selectedRows)
    };



    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">DataTable with Buttons</h2>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                        Export
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                        Add New Record
                    </button>
                </div>
            </div>

            <TableComponent
                column={[
                    "users",
                    "Contact No.",
                    "Company",
                    "Designation",
                    "Teams",
                    "Scheduled",
                    "Salary",
                    "Status",
                ]}
                data={users}
                Layout={[
                    "",
                    "contact",
                    "company",
                    "role",
                    "",
                    "date",
                    "salary",
                    "status",
                ]}
                avatar={{
                    imgUrl: "photo",
                    column: 0,
                    title: "name",
                    subtitle: "email",
                }}
                multiAvatar={{
                    column: 4,
                    imgArray: "teams",
                    imgUrl: "photo",
                    name: "fullName",
                }}
                checkbox={
                    {
                        selectedRows,
                        setSelectedRows
                    }
                }

                actions={{
                    idkey: "id",
                    view: '/details',
                    edit: '/projects',
                    delete: (id) => handleDelete(id),
                    onNavigate: (path) => navigate(path),
                }}
                styles={
                    {
                        TitleFontStyle: "600",
                        // FontSize: 14,
                        // RowBorderColor:"#fa8072",
                        // HeaderBorderColor:"#fa8072",
                        TextAlign:"center"

                    }
                }
            />


        </div>
    );
};

export default DashboardTable;

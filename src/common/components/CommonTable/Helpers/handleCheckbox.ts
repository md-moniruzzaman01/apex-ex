/* eslint-disable @typescript-eslint/no-explicit-any */

// Single checkbox handler
export const handleCheckboxChange = (
  id: number,
  checkedRows: number[],
  setCheckedRows: (rows: number[]) => void
) => {
  if (checkedRows.includes(id)) {
    setCheckedRows(checkedRows.filter((item) => item !== id));
  } else {
    setCheckedRows([...checkedRows, id]);
  }
};

// All-checkbox handler
export const handleAllCheckboxChange = <T extends { [key: string]: any }>(
  checkedRows: number[],
  setCheckedRows: (rows: number[]) => void,
  items: T[],
  idKey: keyof T
) => {
  const allIds = items
    ?.map((item) => item[idKey] as unknown as number) // assert as number
    .filter((id) => id !== undefined && id !== null) || [];

  if (checkedRows.length === allIds.length) {
    setCheckedRows([]);
  } else {
    setCheckedRows(allIds);
  }
};



export const getValue = (item: any, key: string) => {
  return key.split(".").reduce((acc, k) => acc?.[k], item);
};















  // const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  // const dropdownRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // // Close dropdown if clicked outside
  // useEffect(() => {
  //   const handleClickOutside = (event: MouseEvent) => {
  //     if (
  //       openDropdownId &&
  //       dropdownRefs.current[openDropdownId] &&
  //       !dropdownRefs.current[openDropdownId]?.contains(event.target as Node)
  //     ) {
  //       setOpenDropdownId(null);
  //     }
  //   };
  //   document.addEventListener('mousedown', handleClickOutside);
  //   return () => document.removeEventListener('mousedown', handleClickOutside);
  // }, [openDropdownId]);



                      // {dataLayout.map((layout, idx) => (
                      //   <td key={idx} className="p-3">
                      //     {getValue(item, layout) ?? emptyData}
                      //   </td>
                      // ))}




                    //   <td className="relative p-3">
                    //   <button
                    //     onClick={() =>
                    //       setOpenDropdownId(openDropdownId === rowId ? null : rowId)
                    //     }
                    //     className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                    //   >
                    //     Actions
                    //   </button>
                    //   {openDropdownId === rowId && (
                    //     <div
                    //       ref={(el) => (dropdownRefs.current[rowId] = el)}
                    //       className="absolute right-0 mt-1 w-32 bg-white dark:bg-gray-800 border rounded shadow z-50"
                    //     >
                    //       <ul>
                    //         {link && (
                    //           <li
                    //             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center gap-2"
                    //             onClick={() => setOpenDropdownId(null)}
                    //           >
                    //             <NavLink to={`${link}/${rowId}`} className="flex items-center gap-2">
                    //               <IoMdEye /> View
                    //             </NavLink>
                    //           </li>
                    //         )}
                    //         {editPageLink && (
                    //           <li
                    //             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center gap-2"
                    //             onClick={() => setOpenDropdownId(null)}
                    //           >
                    //             <NavLink
                    //               to={`${editPageLink}/${rowId}`}
                    //               className="flex items-center gap-2"
                    //             >
                    //               <MdModeEdit /> Edit
                    //             </NavLink>
                    //           </li>
                    //         )}
                    //         {deleteBtn && deleteFn && (
                    //           <li
                    //             className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer flex items-center gap-2"
                    //             onClick={() => {
                    //               deleteFn(rowId);
                    //               setOpenDropdownId(null);
                    //             }}
                    //           >
                    //             {icons.delete} Delete
                    //           </li>
                    //         )}
                    //       </ul>
                    //     </div>
                    //   )}
                    // </td>
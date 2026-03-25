export interface TableBodyProps {
  [key: string]: string | number; // You can adjust the types based on your data structure
}

export interface TableProps {
  headerData: string[];
  itemData: TableBodyProps[];
  link?: string; // Optional link prop for NavLink
}

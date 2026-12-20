import './lead.css';
import Header from '../../component/header/header';
import { DataGrid } from '@mui/x-data-grid';
const Lead =()=>{
    const rows = [
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 1, name: 'solidana gerbre',email:'soliana@gmail.com', phoneNumber:'+2519324354',field:'website development',qualification:'Qualified',description: 'the Community version' },
  { id: 2, name: 'Data Grid Pro', description: 'the Pro version' },
  { id: 3, name: 'Data Grid Premium', description: 'the Premium version' },
];

const columns = [
  { field: 'name', headerName: 'Full Name', width: 200, rowHeader: true },
  { field: 'email', headerName: 'Email', width: 200, rowHeader: true },
  { field: 'phoneNumber', headerName: 'Number', width: 200, rowHeader: true },
  { field: 'field', headerName: 'Field ', width: 200, rowHeader: true },
  { field: 'qualification', headerName: 'Qualification ', width: 200, rowHeader: true },
  { field: 'description', headerName: 'Description', width: 268},
];
    return(
        <div className="lead">
         <Header/>
         <div className="theTitleOfTableOfLead">
            <h1>CRM Table</h1>
            <span className="NumberOfCredits">30,000 credits</span>
         </div>
            <div style={{ margin:'auto', height: 450, width: '90%' }}>
             <DataGrid rows={rows} columns={columns}
             sx={{
                backgroundColor: "transparent",
                color: "#E5E7EB",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "16px",

                // Column headers
                "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "transparent",
                color: "#AAB8D5",
                borderBottom: "1px solid rgba(255,255,255,0.15)",
                },

                "& .MuiDataGrid-columnHeader": {
                backgroundColor: "transparent",
                },

                // Table cells
                "& .MuiDataGrid-cell": {
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                color: "#E5E7EB",
                },

                // Rows
                "& .MuiDataGrid-row": {
                backgroundColor: "transparent",
                },

                "& .MuiDataGrid-row:hover": {
                backgroundColor: "rgba(255,255,255,0.06)",
                },

                "& .MuiDataGrid-row.Mui-selected": {
                backgroundColor: "rgba(139,92,246,0.15)",
                },

                "& .MuiDataGrid-row.Mui-selected:hover": {
                backgroundColor: "rgba(139,92,246,0.22)",
                },

                // Footer
                "& .MuiDataGrid-footerContainer": {
                borderTop: "1px solid rgba(255,255,255,0.15)",
                color: "#AAB8D5",
                },

                "& .MuiTablePagination-root": {
                color: "#AAB8D5",
                },

                // Icons
                "& .MuiIconButton-root": {
                color: "#AAB8D5",
                },

                // Checkboxes
                "& .MuiCheckbox-root": {
                color: "#A78BFA",
                },

                // Remove focus outline
                "& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus": {
                outline: "none",
                },
            }} />
            </div>
        </div>
    )
}
export default Lead;
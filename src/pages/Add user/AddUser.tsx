import { Button, Box, Dialog, DialogActions, DialogTitle, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, TextField, Typography, Autocomplete, DialogContent, Alert, Grid, InputAdornment, IconButton, Tooltip } from '@mui/material';
import { useEffect, useState } from 'react'
import type { userTypes } from '../../types/users.types';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import api from '../../api services/api';
import type { severityType } from '../../types/common.types';
import { DataGrid } from '@mui/x-data-grid';
import Sidebar from '../../componnets/layouts/Sidebar';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import DeleteIcon from '@mui/icons-material/Delete';
import EditSquareIcon from '@mui/icons-material/EditSquare';
import axios from 'axios';

function AddUser() {

    const [showAddUser, setShowAddUser] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [componentData, setComponentData] = useState<userTypes>({
        user_name: "",
        user_role: "",
        status: "",
        email: "",
        password: "",
        contact_number: "",
        type: "single"
    });
    const [showResponse, setShowResponse] = useState<boolean>(false);
    const [responseMessage, setResponseMessage] = useState<string>("");
    const [responseType, setResponseType] = useState<severityType>("success");
    const [rowsData, setRowsData] = useState<Record<string, any>[]>([]);
    const [columnsData, setColumnsData] = useState<Record<string, any>[]>([]);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [passwordType, setPasswordType] = useState<string>("password");
    const [file, setFile] = useState<File | null>(null);
    const [showDelete, setShowDelete] = useState<boolean>(false);
    const [deleteID, setDeleteId] = useState<string>("");
    const [updateId, setUpdateId] = useState<string>("");
    const [editFlag, setEditFlag] = useState<boolean>(false);

    const columnsActions = {
        field: "actions",
        headerName: "Actions",
        width: 110,
        sortable: false,
        filterable: false,
        renderCell: (params: any) => (
            <>
                <Tooltip title="Edit user" placement="top">
                    <IconButton aria-label="Edit" size="small">
                        <EditSquareIcon onClick={() => { handleEditUser(params.row) }} />
                    </IconButton>
                </Tooltip>
                <IconButton aria-label="Delete" size="small">
                    <DeleteIcon onClick={() => { setDeleteId(params.row.id); setShowDelete(true); }} />
                </IconButton>
            </>
        )
    };

    // for editing the user
    const handleEditUser = (row: Record<string, any>) => {
        setUpdateId(row.id);
        setEditFlag(true);
        setShowAddUser(true);
        setComponentData({
            user_name: row.user_name,
            user_role: row.user_role,
            status: row.status,
            email: row.email,
            password: row.password,
            contact_number: row.contact_number,
            type: "single"
        })
    };

    // for updating the user details;
    const update_user_fn = async () => {
        try {
            const responseData = await api.patch(`/update_user/${updateId}`, componentData);
            if (responseData) {
                setLoading(false);
                setShowResponse(true);
                setResponseMessage(responseData.message || "");
                const type: string = responseData.type.toLowerCase();
                if (["success", "error", "warning", "info"].includes(type)) {
                    setResponseType(type as severityType);
                };
                setTimeout(() => {
                    setShowResponse(false);
                    if (type === "success") {
                        setShowAddUser(false);
                        setComponentData({
                            user_name: "",
                            user_role: "",
                            status: "",
                            email: "",
                            password: "",
                            contact_number: "",
                            type: "single"
                        })
                        fetch_users_data();
                    }
                }, 3000);
            }
        } catch (error: any) {
            setLoading(false)
            setShowResponse(true);
            setResponseMessage(error.message || "");
        }
    }

    //  function to create the user
    const createUser_fn = async () => {
        setLoading(true);
        try {
            const data = {
                type: "bulk",
                users: file
            };

            const responseData = await api.post("/create_user", componentData.type === "single" ? componentData : data)
            if (responseData) {
                setLoading(false);
                setShowResponse(true);
                setResponseMessage(responseData.message || "");
                const type: string = responseData.type.toLowerCase();
                if (["success", "error", "warning", "info"].includes(type)) {
                    setResponseType(type as severityType);
                };
                setTimeout(() => {
                    setShowResponse(false);
                    if (type === "success") {
                        setShowAddUser(false);
                        setComponentData({
                            user_name: "",
                            user_role: "",
                            status: "",
                            email: "",
                            password: "",
                            contact_number: "",
                            type: "single"
                        })
                        fetch_users_data();
                    }
                }, 3000);
            }
        } catch (error: any) {
            setLoading(false)
            setShowResponse(true);
            setResponseMessage(error.message || "");
        };
    };

    //  for deleting the user
    const handle_delete_user = async () => {
        setLoading(true)
        try {
            const responseData = await api.delete(`/delete_user/${deleteID}`);
            setLoading(false)
            if (responseData) {
                setShowResponse(true)
                const type: string = responseData.type.toLowerCase();
                setResponseMessage(responseData.message || "");
                if (["success", "error", "warning", "info"].includes(type)) {
                    setResponseType(type as severityType);
                };
                setTimeout(() => {
                    if (responseData.type === "Success") {
                        setShowResponse(false);
                        setShowDelete(false);
                    }
                }, 3000);
            }
        } catch (error: unknown) {
            setLoading(false)
            if (axios.isAxiosError(error)) {
                console.log(error.response?.data)
                console.log(error.message)
            }
        }
    }

    const cancel_fn = () => {
        setComponentData({
            user_name: "",
            user_role: "",
            status: "",
            email: "",
            password: "",
            contact_number: ""
        });
        setFile(null);
        setShowAddUser(false);
    };

    //  for file upload
    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        const formData = new FormData();
        formData.append("file", selectedFile);
        const responseData = await api.post("/upload_file", formData);
        if (responseData) {
            setFile(responseData.componentData.file_data || [])
        }
    };

    //  for getting all the users data
    const fetch_users_data = async () => {
        try {
            const responseData = await api.get("/get_users_data");
            if (responseData) {
                const allRowsData = responseData.componentData.data.map(({ _id, ...row }: Record<string, any>) => ({
                    ...row,
                    id: _id
                }));
                setRowsData(allRowsData);
                const allData: string[] = Object.keys(responseData.componentData.data[0])
                const ColumnsData = allData.map((item: any) => ({
                    field: item,
                    width: 200,
                    headerName: item.replace("_", " ").toLowerCase().replace(/(?:^|\s)\S/g, (char: string) => char.toUpperCase()),
                    align: "center",
                    headerAlign: "center",
                    renderCell: (params: any) => (
                        <span
                            style={{
                                textDecoration: item === "email" ? "underline" : "none",
                                color:
                                    item === "status"
                                        ? params.value === "active" || params.value === "Active"
                                            ? "green"
                                            : "red"
                                        : "inherit",
                                fontWeight: item === "status" ? 600 : 400

                            }}
                        >
                            {item === "password" ? "•".repeat(params.value?.length || 8) : params.value}
                        </span>
                    )
                }));
                setColumnsData([...ColumnsData, columnsActions]);
            }
        } catch (error: any) {
            throw error.message;
        }
    };

    useEffect(() => {
        fetch_users_data();
        return () => { };
    }, []);

    //  fior changing the password field type
    const handle_password_type = (value: boolean, type: string) => {
        setShowPassword(value)
        setPasswordType(type)
    }

    return (
        <Box sx={{
            display: "flex"
        }}>
            <Box sx={{
                width: "3%",
                backgroundColor: "green",
                height: "100vh"
            }}>
                <Sidebar />
            </Box>
            <Box sx={{
                flex: 1,
            }}>
                <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="h5">Add user</Typography>
                    <Button id="btn" variant="contained" onClick={() => { setShowAddUser(true) }} startIcon={<PersonAddAltIcon />}>Add user</Button>
                </Box>

                <Box>
                    <DataGrid
                        showToolbar
                        columns={columnsData}
                        rows={rowsData}
                        columnVisibilityModel={{
                            _id: false,
                            __v: false
                        }}
                    />
                </Box>

                <Dialog
                    open={showAddUser}
                    onClose={() => { setShowAddUser(false); }}
                >
                    <DialogTitle>Add user</DialogTitle>
                    <DialogContent>
                        {
                            showResponse &&
                            <Alert severity={responseType} sx={{ mb: 2 }}>
                                {responseMessage}
                            </Alert>
                        }

                        <Box>
                            <FormControl>
                                <RadioGroup
                                    defaultValue="single"
                                    name="radio-buttons-group"
                                    value={componentData.type}
                                    onChange={event => setComponentData({ ...componentData, type: event.target.value })}
                                    row
                                >
                                    <FormControlLabel value="single" control={<Radio />} label="Single user" />
                                    {!editFlag && <FormControlLabel value="bulk" control={<Radio />} label="Bulk user" />}
                                </RadioGroup>
                            </FormControl>
                        </Box>

                        {componentData.type === "single" && <>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Name"
                                        required
                                        value={componentData.user_name}
                                        onChange={(event) => {
                                            setComponentData({ ...componentData, user_name: event.target.value })
                                        }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Email"
                                        type="email"
                                        required
                                        value={componentData.email}
                                        onChange={(event) => {
                                            setComponentData({ ...componentData, email: event.target.value })
                                        }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Contact number"
                                        required
                                        value={componentData.contact_number}
                                        onChange={(event) => {
                                            setComponentData({ ...componentData, contact_number: event.target.value })
                                        }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <Autocomplete
                                        fullWidth
                                        disablePortal
                                        options={[...new Set([])]}
                                        value={componentData.user_role}
                                        onInputChange={(_: any, newValue: string) => {
                                            setComponentData({ ...componentData, user_role: newValue || "" });
                                        }}
                                        renderInput={(params: any) => (
                                            <TextField {...params} label="Role" />
                                        )}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        label="Password"
                                        type={passwordType}
                                        required
                                        value={componentData.password}
                                        onChange={(event) => {
                                            setComponentData({ ...componentData, password: event.target.value })
                                        }}
                                        slotProps={{
                                            input: {
                                                endAdornment: <InputAdornment position="start">{
                                                    showPassword ? <VisibilityOffIcon sx={{ cursor: "pointer" }} onClick={() => { handle_password_type(false, "password") }} /> : <VisibilityIcon sx={{ cursor: "pointer" }} onClick={() => { handle_password_type(true, "text") }} />
                                                }</InputAdornment>,
                                            },
                                        }}
                                    />
                                </Grid>
                            </Grid>

                            <FormControl>
                                <FormLabel >Status</FormLabel>
                                <RadioGroup
                                    defaultValue="active"
                                    name="radio-buttons-group"
                                    value={componentData.status}
                                    onChange={event => setComponentData({ ...componentData, status: event.target.value })}
                                    row
                                >
                                    <FormControlLabel value="active" control={<Radio />} label="Active" />
                                    <FormControlLabel value="Inactive" control={<Radio />} label="Inactive" />
                                </RadioGroup>
                            </FormControl>
                        </>}


                        {(componentData.type !== "single") &&
                            <>
                                <Alert severity="info" >
                                    Please refer above excel file for the sample data and columns
                                    <a download href="/public/sample/sample_users.xlsx">Sample.xlsx</a>
                                </Alert>
                                <TextField
                                    type="file"
                                    onChange={handleFileChange}
                                    slotProps={{
                                        htmlInput: {
                                            accept: ".xlsx, .xls, .csv"
                                        }
                                    }}
                                />
                            </>
                        }

                    </DialogContent>
                    <DialogActions>
                        <Button id="btn" variant="contained" onClick={cancel_fn} sx={{ textTransform: "capitalize" }}>Cancel</Button>
                        <Button id="btn" loading={loading} variant="contained" onClick={editFlag ? update_user_fn : createUser_fn} sx={{ textTransform: "capitalize" }}>{editFlag ? "Update" : "Create"}</Button>
                    </DialogActions>
                </Dialog>

                {/* </Dialog> dialog for deleting the user */}
                <Dialog
                    open={showDelete}
                    onClose={() => { setShowDelete(false) }}
                    fullWidth
                    maxWidth="sm"
                >
                    <DialogTitle>Delete user</DialogTitle>
                    <DialogContent>
                        {
                            showResponse &&
                            <Alert severity={responseType} sx={{ mb: 2 }}>
                                {responseMessage}
                            </Alert>
                        }

                        Do you want to delete user {deleteID}  ?
                    </DialogContent>
                    <DialogActions>
                        <Button id="btn" variant="contained" sx={{ textTransform: "capitalize" }}
                            onClick={() => { setShowDelete(false) }}>
                            Cancel
                        </Button>
                        <Button loading={loading} id="btn" variant="contained" sx={{ textTransform: "capitalize" }} onClick={handle_delete_user}>
                            Delete
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box >
        </Box>
    )
}

export default AddUser

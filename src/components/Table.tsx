import React, { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TextField, Pagination, IconButton, Chip, Box, Typography,
  Avatar, MenuItem, Select, Checkbox
} from "@mui/material";
import { Edit, Delete, Visibility, Search, Person, Menu as MenuIcon, ArrowUpward, ArrowDownward } from "@mui/icons-material";

// ANIMATION
const fadeIn = {
  animation: "fadeSlide 0.4s ease",
};

const FullFilterTable = () => {
  const rows = [
    { id: 1, name: "Reshma", status: "Active", date: 21 },
    { id: 2, name: "Anu", status: "Pending", date: 23 },
    { id: 3, name: "Megha", status: "Inactive", date: 28 },
    { id: 4, name: "Muffed", status: "Pending", date: 20 },
    { id: 5, name: "Anees", status: "Active", date: 24 },
    { id: 6, name: "Afaf", status: "Inactive", date: 41 },
  ];

  const getStatusColor = (status) => {
    if (status === "Active") return "success";
    if (status === "Pending") return "warning";
    return "error";
  };

  /** FILTER STATES */
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  /** MULTI-COLUMN SORT STATES */
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const handleSort = (column) => {
    setSortConfig((prev) => ({
      key: column,
      direction: prev.key === column && prev.direction === "asc" ? "desc" : "asc"
    }));
  };

  /** SORT LOGIC */
  const sortedData = [...rows].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const col = sortConfig.key;

    if (typeof a[col] === "string") {
      return sortConfig.direction === "asc"
        ? a[col].localeCompare(b[col])
        : b[col].localeCompare(a[col]);
    }

    return sortConfig.direction === "asc" ? a[col] - b[col] : b[col] - a[col];
  });

  /** FILTER LOGIC */
  const filtered = sortedData
    .filter((row) => row.name.toLowerCase().includes(search.toLowerCase()))
    .filter((row) => (statusFilter === "All" ? true : row.status === statusFilter));

  /** PAGINATION */
  const [page, setPage] = useState(1);
  const rowsPerPage = 5;

  const paginated = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  /** ROW SELECTION */
  const [selected, setSelected] = useState([]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(paginated.map((row) => row.id));
    } else {
      setSelected([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const isAllSelected = paginated.length > 0 && selected.length === paginated.length;

  return (
    <>
      {/* ANIMATION KEYFRAMES */}
      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Box sx={{ p: 3, display: "flex", justifyContent: "center" }}>
        <Box
          sx={{
            width: "80%",
            maxWidth: "900px",
            bgcolor: "#fff",
            borderRadius: "20px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            p: 3,
          }}
        >
          {/* TOP BAR */}
          <Box sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}>
            <Typography variant="h6" fontWeight="bold">
              Material UI Table
            </Typography>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Search sx={{ cursor: "pointer", opacity: 0.7 }} />
              <Person sx={{ cursor: "pointer", opacity: 0.7 }} />
              <MenuIcon sx={{ cursor: "pointer", opacity: 0.7 }} />
            </Box>
          </Box>

          {/* FILTER BAR */}
          <Box sx={{
            mb: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            bgcolor: "#f7f7f7",
            p: 2,
            borderRadius: "12px",
          }}>
            {/* SEARCH */}
            <TextField
              placeholder="Search…"
              variant="outlined"
              size="small"
              sx={{ width: "40%", bgcolor: "#fff", borderRadius: "8px" }}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* STATUS FILTER */}
            <Box sx={{ display: "flex", gap: 1 }}>
              {["All", "Active", "Pending", "Inactive"].map((status) => (
                <Chip
                  key={status}
                  label={status}
                  color={status === statusFilter ? "primary" : "default"}
                  onClick={() => setStatusFilter(status)}
                  sx={{ cursor: "pointer", borderRadius: "20px" }}
                />
              ))}
            </Box>

            {/* SORT DROPDOWN */}
            <Select
              value={sortConfig.key || ""}
              onChange={(e) => handleSort(e.target.value)}
              size="small"
              sx={{ width: "140px", bgcolor: "#fff", borderRadius: "8px" }}
            >
              <MenuItem value="name">Sort by Name</MenuItem>
              <MenuItem value="date">Sort by Date</MenuItem>
              <MenuItem value="status">Sort by Status</MenuItem>
            </Select>
          </Box>

          {/* TABLE */}
          <TableContainer component={Paper} sx={{ borderRadius: "12px", overflow: "hidden" }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f9fafb" }}>
                  <TableCell padding="checkbox">
                    <Checkbox checked={isAllSelected} onChange={handleSelectAll} />
                  </TableCell>

                  {/** Sortable Columns */}
                  {["name", "status", "date"].map((col) => (
                    <TableCell
                      key={col}
                      sx={{ fontWeight: 600, cursor: "pointer" }}
                      onClick={() => handleSort(col)}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        {col.charAt(0).toUpperCase() + col.slice(1)}
                        {sortConfig.key === col &&
                          (sortConfig.direction === "asc" ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />)}
                      </Box>
                    </TableCell>
                  ))}

                  <TableCell align="right" sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {paginated.map((row) => (
                  <TableRow key={row.id} hover sx={fadeIn}>
                    <TableCell padding="checkbox">
                      <Checkbox
                        checked={selected.includes(row.id)}
                        onChange={() => handleSelectRow(row.id)}
                      />
                    </TableCell>

                    <TableCell sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        sx={{
                          width: 8, height: 8,
                          bgcolor:
                            row.status === "Active"
                              ? "green"
                              : row.status === "Pending"
                              ? "#fbc02d"
                              : "red",
                        }}
                      />
                      {row.name}
                    </TableCell>

                    <TableCell>
                      <Chip label={row.status} color={getStatusColor(row.status)} size="small" />
                    </TableCell>

                    <TableCell>{row.date}</TableCell>

                    <TableCell align="right">
                      <IconButton size="small"><Visibility /></IconButton>
                      <IconButton size="small"><Edit /></IconButton>
                      <IconButton size="small" color="error"><Delete /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* PAGINATION */}
          <Pagination
            count={Math.ceil(filtered.length / rowsPerPage)}
            page={page}
            onChange={(e, v) => setPage(v)}
            color="primary"
            sx={{ mt: 2, display: "flex", justifyContent: "center" }}
          />
        </Box>
      </Box>
    </>
  );
};

export default FullFilterTable;

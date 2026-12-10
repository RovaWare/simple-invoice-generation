import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import {
  ThemeProvider,
  createTheme,
  useTheme,
  CssBaseline,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
  Paper,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  Tooltip as MuiTooltip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  ReceiptLong,
  PeopleAlt,
  Inventory2,
  Payments,
  BarChart,
  Settings as SettingsIcon,
  HelpOutline,
  Logout,
  Search,
  NotificationsNone,
  Add,
  FileDownload,
  Visibility,
  Edit,
  Delete,
  Close,
  Menu as MenuIcon,
  KeyboardArrowDown,
  CalendarMonth,
  Business,
  CloudUpload,
  ChevronRight,
  FilterList,
  DarkModeOutlined,
  LightModeOutlined,
} from '@mui/icons-material';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import jsPDF from 'jspdf';
import './style.css';

const loadLocal = (key, fallback) => {
  try {
    const v = localStorage.getItem('northstar_' + key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};

const getInitialTheme = () => (loadLocal('theme', 'light') === 'dark' ? 'dark' : 'light');

const buildTheme = (mode) => {
  const isDark = mode === 'dark';
  const borderColor = isDark ? '#262e3d' : '#e5e0d5';
  const rowBorderColor = isDark ? '#212836' : '#ebe7dd';
  const paperBg = isDark ? '#161b24' : '#faf8f4';
  const defaultBg = isDark ? '#0f1218' : '#f4f1ea';
  const textPrimary = isDark ? '#eceff5' : '#1e2430';
  const textSecondary = isDark ? '#98a2b3' : '#6a6e77';

  return createTheme({
    palette: {
      mode,
      primary: isDark
        ? { main: '#456fd9', light: '#82a6ff', dark: '#355cc2', contrastText: '#ffffff' }
        : { main: '#315fce', light: '#547ce0', dark: '#2448a5', contrastText: '#ffffff' },
      background: { default: defaultBg, paper: paperBg },
      text: { primary: textPrimary, secondary: textSecondary },
      divider: borderColor,
      success: { main: isDark ? '#3fb97c' : '#198754' },
      warning: { main: isDark ? '#e6a83a' : '#d18a20' },
      error: { main: isDark ? '#e4696b' : '#d14e50' },
    },
    typography: {
      fontFamily: 'Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      button: { textTransform: 'none', fontWeight: 600 },
      h5: { fontWeight: 700, fontSize: 22 },
    },
    shape: { borderRadius: 9 },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            boxShadow: isDark
              ? '0 2px 6px rgba(0, 0, 0, 0.28)'
              : '0 1px 3px rgba(34, 28, 18, 0.04)',
            border: `1px solid ${borderColor}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            border: 0,
            borderBottom: `1px solid ${borderColor}`,
            boxShadow: 'none',
            backgroundColor: paperBg,
          },
          colorInherit: {
            backgroundColor: paperBg,
            color: textPrimary,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: rowBorderColor,
            padding: '13px 16px',
            fontSize: 13,
          },
          head: {
            fontWeight: 600,
            color: textSecondary,
            background: isDark ? '#1d2330' : '#f0ece3',
            fontSize: 12,
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            '&.MuiTableRow-hover:hover': {
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.03)'
                : 'rgba(30, 36, 48, 0.025)',
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#12161e' : '#fcfbf8',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#2b3446' : '#dfd9cd',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? '#46546e' : '#c6bfb0',
            },
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: isDark ? { '&.Mui-selected': { color: '#82a6ff' } } : {},
        },
      },
      MuiTabs: {
        styleOverrides: {
          indicator: isDark ? { backgroundColor: '#82a6ff' } : {},
        },
      },
      MuiButton: {
        styleOverrides: {
          textPrimary: isDark ? { color: '#82a6ff' } : {},
          outlinedPrimary: isDark
            ? { color: '#82a6ff', borderColor: 'rgba(130, 166, 255, 0.45)' }
            : {},
        },
      },
    },
  });
};

const NAV = [
  ['Dashboard', DashboardIcon],
  ['Invoices', ReceiptLong],
  ['Customers', PeopleAlt],
  ['Products', Inventory2],
  ['Expenses', Payments],
  ['Reports', BarChart],
  ['Settings', SettingsIcon],
];

const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });

const chartData = [
  { month: 'Jul', revenue: 68000 },
  { month: 'Aug', revenue: 82000 },
  { month: 'Sep', revenue: 74000 },
  { month: 'Oct', revenue: 108000 },
  { month: 'Nov', revenue: 94000 },
  { month: 'Dec', revenue: 126000 },
];

const initC = [
  {
    id: 1,
    name: 'Aarav Mehta',
    email: 'aarav@mehtastudio.in',
    phone: '+91 98765 43210',
    gstin: '23AABCU9603R1ZM',
    address: '12, Scheme No. 54, Indore, Madhya Pradesh',
  },
  {
    id: 2,
    name: 'Narmada Organics',
    email: 'accounts@narmadaorganics.in',
    phone: '+91 98260 11234',
    gstin: '23AAFCN2134L1ZQ',
    address: 'Industrial Area, Barwaha, Madhya Pradesh',
  },
  {
    id: 3,
    name: 'Saanvi Retail Pvt. Ltd.',
    email: 'finance@saanviretail.in',
    phone: '+91 731 401 2200',
    gstin: '23AAYCS4821E1ZR',
    address: 'Vijay Nagar, Indore, Madhya Pradesh',
  },
];

const initP = [
  {
    id: 1,
    name: 'Brand identity design',
    desc: 'Logo, typography and brand guidelines',
    price: 24000,
    gst: 18,
    unit: 'Project',
  },
  {
    id: 2,
    name: 'Website development',
    desc: 'Business website design and development',
    price: 45000,
    gst: 18,
    unit: 'Project',
  },
  {
    id: 3,
    name: 'Monthly retainer',
    desc: 'Ongoing creative support',
    price: 12000,
    gst: 18,
    unit: 'Month',
  },
];

const initI = [
  {
    id: 1,
    no: 'INV-2025-042',
    customer: 'Aarav Mehta',
    date: '2025-11-28',
    due: '2025-12-12',
    amount: 28320,
    status: 'Paid',
  },
  {
    id: 2,
    no: 'INV-2025-041',
    customer: 'Narmada Organics',
    date: '2025-11-25',
    due: '2025-12-09',
    amount: 53100,
    status: 'Pending',
  },
  {
    id: 3,
    no: 'INV-2025-040',
    customer: 'Saanvi Retail Pvt. Ltd.',
    date: '2025-11-20',
    due: '2025-12-04',
    amount: 14160,
    status: 'Overdue',
  },
];

const initE = [
  {
    id: 1,
    name: 'Adobe Creative Cloud',
    category: 'Software',
    amount: 4230,
    date: '2025-12-01',
    method: 'Credit card',
    desc: 'Monthly subscription',
  },
  {
    id: 2,
    name: 'Office internet',
    category: 'Utilities',
    amount: 1499,
    date: '2025-11-29',
    method: 'UPI',
    desc: 'Business broadband',
  },
];

document.documentElement.dataset.theme = getInitialTheme();

function App() {
  const [mode, setMode] = useState(getInitialTheme);
  const [page, setPage] = useState('Dashboard');
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState('');
  const [customers, setC] = useState(() => loadLocal('customers', initC));
  const [products, setP] = useState(() => loadLocal('products', initP));
  const [invoices, setI] = useState(() => loadLocal('invoices', initI));
  const [expenses, setE] = useState(() => loadLocal('expenses', initE));
  const [dialog, setD] = useState(null);
  const [selected, setSel] = useState(null);
  const [toast, setToast] = useState('');

  const isDark = mode === 'dark';
  const theme = useMemo(() => buildTheme(mode), [mode]);

  useEffect(() => {
    localStorage.setItem('northstar_theme', JSON.stringify(mode));
    document.documentElement.dataset.theme = mode;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0f1218' : '#f4f1ea');
  }, [mode, isDark]);

  useEffect(() => {
    localStorage.setItem('northstar_customers', JSON.stringify(customers));
  }, [customers]);
  useEffect(() => {
    localStorage.setItem('northstar_products', JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem('northstar_invoices', JSON.stringify(invoices));
  }, [invoices]);
  useEffect(() => {
    localStorage.setItem('northstar_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const notify = (t) => setToast(t);
  const toggleTheme = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));

  const filtered = (a, keys) =>
    a.filter((x) => keys.some((k) => String(x[k] || '').toLowerCase().includes(query.toLowerCase())));

  const save = (type, item) => {
    const setters = { Customer: setC, Product: setP, Expense: setE, Invoice: setI };
    setters[type]((a) =>
      item.id ? a.map((x) => (x.id === item.id ? item : x)) : [{ ...item, id: Date.now() }, ...a]
    );
    setD(null);
    notify(type + ' saved');
  };

  const remove = (type, id) => {
    ({ Customer: setC, Product: setP, Expense: setE, Invoice: setI })[type]((a) =>
      a.filter((x) => x.id !== id)
    );
    notify(type + ' deleted');
  };

  const pdf = (inv) => {
    const d = new jsPDF();
    d.setFontSize(24);
    d.text('INVOICE', 20, 25);
    d.setFontSize(10);
    d.text('Northstar Creative Studio · Indore, Madhya Pradesh', 20, 40);
    d.text('Invoice: ' + (inv.no || 'INV-2025-043'), 20, 60);
    d.text('Bill to: ' + (inv.customer || 'Customer'), 20, 70);
    d.text('Date: ' + (inv.date || '') + '   Due: ' + (inv.due || ''), 20, 80);
    d.line(20, 90, 190, 90);
    d.text(inv.lineName || 'Professional services', 20, 105);
    d.text(money(inv.amount), 160, 105);
    d.text('Total due: ' + money(inv.amount), 130, 130);
    d.save((inv.no || 'invoice') + '.pdf');
    notify('PDF downloaded');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Drawer
          variant="permanent"
          className="desktop-drawer"
          sx={{
            width: 248,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: 248,
              boxSizing: 'border-box',
              border: 0,
              borderRight: '1px solid',
              borderColor: 'divider',
            },
          }}
        >
          <Sidebar page={page} setPage={setPage} />
        </Drawer>
        <Drawer
          open={mobile}
          onClose={() => setMobile(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: 248,
              border: 0,
              borderRight: '1px solid',
              borderColor: 'divider',
            },
          }}
        >
          <Sidebar
            page={page}
            setPage={(p) => {
              setPage(p);
              setMobile(false);
            }}
          />
        </Drawer>

        <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
          <AppBar position="sticky" elevation={0} color="inherit">
            <Toolbar sx={{ minHeight: '68px!important', px: { xs: 2, md: 4 }, gap: 1.5 }}>
              <IconButton className="mobile-menu" onClick={() => setMobile(true)}>
                <MenuIcon />
              </IconButton>
              <Typography sx={{ fontSize: 15, fontWeight: 650, flex: 1 }}>
                {page === 'Dashboard' ? 'Good morning, Priya' : page}
              </Typography>
              <TextField
                className="top-search"
                size="small"
                placeholder="Search anything..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ fontSize: 19 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <MuiTooltip title={isDark ? 'Switch to off-white theme' : 'Switch to dark theme'}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={toggleTheme}
                  startIcon={
                    isDark ? (
                      <LightModeOutlined fontSize="small" />
                    ) : (
                      <DarkModeOutlined fontSize="small" />
                    )
                  }
                  aria-label={isDark ? 'Switch to off-white theme' : 'Switch to dark theme'}
                  className="theme-toggle-btn"
                >
                  <span className="theme-toggle-label">{isDark ? 'Off-white' : 'Dark'}</span>
                </Button>
              </MuiTooltip>
              <IconButton>
                <NotificationsNone />
              </IconButton>
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: 'var(--accent-soft)',
                  color: 'var(--accent-text)',
                }}
              >
                PS
              </Avatar>
              <Box className="user-head">
                <b>Priya Sharma</b>
                <small>Admin</small>
              </Box>
              <KeyboardArrowDown />
            </Toolbar>
          </AppBar>

          <Box className="main-content">
            {page === 'Dashboard' ? (
              <Dashboard invoices={invoices} expenses={expenses} open={setPage} />
            ) : page === 'Invoices' ? (
              <InvoicePage
                invoices={filtered(invoices, ['no', 'customer', 'status'])}
                all={invoices}
                setDialog={setD}
                setSelected={setSel}
                remove={remove}
                exportPDF={pdf}
                money={money}
              />
            ) : page === 'Customers' ? (
              <TablePage
                title="Customers"
                subtitle="Keep your client information organized."
                button="Add customer"
                rows={filtered(customers, ['name', 'email', 'phone'])}
                columns={['Customer', 'Email', 'Phone', 'GSTIN', 'Address']}
                render={(r) => (
                  <>
                    <b>{r.name}</b>
                    <span>{r.email}</span>
                    <span>{r.phone}</span>
                    <span>{r.gstin}</span>
                    <span>{r.address}</span>
                  </>
                )}
                add={() => setD({ type: 'Customer' })}
                edit={(r) => setD({ type: 'Customer', item: r })}
                del={(r) => remove('Customer', r.id)}
                view={(r) => setSel({ type: 'Customer', item: r })}
              />
            ) : page === 'Products' ? (
              <TablePage
                title="Products & services"
                subtitle="Your catalog for faster invoice creation."
                button="Add product"
                rows={filtered(products, ['name', 'desc'])}
                columns={['Product', 'Description', 'Price', 'GST', 'Unit']}
                render={(r) => (
                  <>
                    <b>{r.name}</b>
                    <span>{r.desc}</span>
                    <span>{money(r.price)}</span>
                    <span>{r.gst}%</span>
                    <span>{r.unit}</span>
                  </>
                )}
                add={() => setD({ type: 'Product' })}
                edit={(r) => setD({ type: 'Product', item: r })}
                del={(r) => remove('Product', r.id)}
              />
            ) : page === 'Expenses' ? (
              <ExpensePage
                expenses={filtered(expenses, ['name', 'category'])}
                total={expenses.reduce((a, b) => a + Number(b.amount), 0)}
                money={money}
                add={() => setD({ type: 'Expense' })}
                edit={(r) => setD({ type: 'Expense', item: r })}
                del={(id) => remove('Expense', id)}
              />
            ) : page === 'Reports' ? (
              <Reports invoices={invoices} expenses={expenses} money={money} />
            ) : (
              <Settings notify={notify} themeMode={mode} onChangeTheme={setMode} />
            )}
          </Box>
        </Box>

        <Dialog
          open={!!dialog}
          onClose={() => setD(null)}
          fullWidth
          maxWidth={dialog?.type === 'Invoice' ? 'md' : 'sm'}
        >
          <DialogTitle>
            {dialog?.type === 'Invoice'
              ? 'Create invoice'
              : `${dialog?.item ? 'Edit' : 'Add'} ${dialog?.type?.toLowerCase()}`}
            <IconButton sx={{ float: 'right' }} onClick={() => setD(null)}>
              <Close />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            {dialog && (
              <EntityForm
                type={dialog.type}
                item={dialog.item}
                customers={customers}
                products={products}
                save={save}
                preview={pdf}
                notify={notify}
              />
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={!!selected} onClose={() => setSel(null)}>
          <DialogTitle>{selected?.type} details</DialogTitle>
          <DialogContent>
            {selected && <Detail item={selected.item} money={money} />}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSel(null)}>Close</Button>
          </DialogActions>
        </Dialog>

        <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast('')}>
          <Alert severity="success">{toast}</Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}

function Sidebar({ page, setPage }) {
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', px: 2, py: 2.5 }}>
      <Box className="brand">
        <Box className="brand-mark">N</Box>
        <Box>
          <b>northstar</b>
          <small>BILLING</small>
        </Box>
      </Box>
      <Typography className="nav-caption">WORKSPACE</Typography>
      <List>
        {NAV.map(([n, I]) => (
          <ListItemButton
            key={n}
            selected={page === n}
            onClick={() => setPage(n)}
            sx={{
              borderRadius: 1.5,
              mb: 0.3,
              minHeight: 42,
              '&.Mui-selected': {
                bgcolor: 'var(--accent-soft)',
                color: 'var(--accent-text)',
                '&:hover': { bgcolor: 'var(--accent-soft)' },
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 36,
                color: page === n ? 'var(--accent-text)' : 'var(--text-muted)',
              }}
            >
              <I fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary={n}
              primaryTypographyProps={{ fontSize: 13, fontWeight: page === n ? 650 : 500 }}
            />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ mt: 'auto' }}>
        <Divider />
        <ListItemButton onClick={() => setPage('Settings')}>
          <ListItemIcon>
            <HelpOutline />
          </ListItemIcon>
          <ListItemText primary="Help & Support" />
        </ListItemButton>
        <Box className="profile-bottom">
          <Avatar sx={{ bgcolor: 'var(--accent-soft)', color: 'var(--accent-text)' }}>PS</Avatar>
          <Box>
            <b>Priya Sharma</b>
            <small>Northstar Studio</small>
          </Box>
          <Logout fontSize="small" />
        </Box>
      </Box>
    </Box>
  );
}

function Header({ eyebrow, title, subtitle, action }) {
  return (
    <Box className="page-heading">
      <Box>
        <Typography className="eyebrow">{eyebrow}</Typography>
        <Typography variant="h5">{title}</Typography>
        <Typography color="text.secondary" fontSize={13} mt={0.5}>
          {subtitle}
        </Typography>
      </Box>
      {action}
    </Box>
  );
}

function useChartTheme() {
  const muiTheme = useTheme();
  const isDark = muiTheme.palette.mode === 'dark';
  return {
    gridColor: isDark ? '#232b3a' : '#e9e5dc',
    strokeColor: isDark ? '#7499f7' : '#3b67d4',
    gradientStart: isDark ? '#6b92f5' : '#4e78e0',
    gradientOpacity: isDark ? 0.28 : 0.18,
    tickStyle: { fill: muiTheme.palette.text.secondary, fontSize: 12 },
    tooltipStyle: {
      backgroundColor: muiTheme.palette.background.paper,
      borderColor: muiTheme.palette.divider,
      borderRadius: 8,
      color: muiTheme.palette.text.primary,
    },
  };
}

function Dashboard({ invoices, open }) {
  const ct = useChartTheme();
  return (
    <>
      <Box className="welcome-row">
        <Box>
          <Typography variant="h5">
            Good morning, Priya <span className="wave">✦</span>
          </Typography>
          <Typography color="text.secondary" fontSize={13} mt={0.6}>
            Here’s what’s happening with your business today.
          </Typography>
        </Box>
        <Typography color="text.secondary" fontSize={12} className="today-date">
          <CalendarMonth fontSize="small" /> Tuesday, December 10, 2025
        </Typography>
      </Box>

      <Grid container spacing={2} className="stat-grid">
        <Metric
          label="Total revenue"
          value={money(
            invoices.filter((i) => i.status === 'Paid').reduce((a, b) => a + b.amount, 0) + 172000
          )}
          change="12.8%"
        />
        <Metric label="Total invoices" value={invoices.length + 38} />
        <Metric
          label="Paid invoices"
          value={invoices.filter((i) => i.status === 'Paid').length + 31}
        />
        <Metric
          label="Pending invoices"
          value={invoices.filter((i) => i.status !== 'Paid').length + 7}
          foot="outstanding"
        />
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={8}>
          <Paper className="panel">
            <div className="panel-head">
              <div>
                <b>Revenue overview</b>
                <small>Monthly income · last 6 months</small>
              </div>
              <Button size="small">Last 6 months⌄</Button>
            </div>
            <div className="chart">
              <ResponsiveContainer>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={ct.gradientStart} stopOpacity={ct.gradientOpacity} />
                      <stop offset="100%" stopColor={ct.gradientStart} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={ct.gridColor} vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={ct.tickStyle} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={ct.tickStyle}
                    tickFormatter={(v) => '₹' + v / 1000 + 'k'}
                  />
                  <Tooltip
                    formatter={money}
                    contentStyle={ct.tooltipStyle}
                    itemStyle={{ color: ct.strokeColor }}
                  />
                  <Area
                    dataKey="revenue"
                    stroke={ct.strokeColor}
                    strokeWidth={2.5}
                    fill="url(#rev)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Paper className="panel">
            <div className="panel-head">
              <div>
                <b>Quick actions</b>
                <small>Common tasks, right at hand</small>
              </div>
            </div>
            {[
              ['Create a new invoice', 'Invoices'],
              ['Add a customer', 'Customers'],
              ['Record an expense', 'Expenses'],
            ].map(([t, p]) => (
              <Button
                className="quick-action"
                key={p}
                onClick={() => open(p)}
                startIcon={<Add />}
              >
                {t}
                <ChevronRight />
              </Button>
            ))}
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <RecentInvoices invoices={invoices.slice(0, 4)} money={money} open={open} />
        </Grid>
      </Grid>
    </>
  );
}

function Metric({ label, value, change, foot }) {
  return (
    <Grid item xs={6} md={3}>
      <Paper className="metric">
        <Typography color="text.secondary" fontSize={12}>
          {label}
        </Typography>
        <Typography fontSize={25} fontWeight={700} mt={1}>
          {value}
        </Typography>
        <Typography color="text.secondary" fontSize={11} mt={0.7}>
          {change ? '↑ ' + change + ' vs last month' : foot || 'vs. last month'}
        </Typography>
      </Paper>
    </Grid>
  );
}

function Status({ status }) {
  const isDark = useTheme().palette.mode === 'dark';
  const map = isDark
    ? {
        Paid: ['rgba(46, 184, 114, 0.16)', '#5fd69b'],
        Pending: ['rgba(235, 169, 55, 0.16)', '#f3be5b'],
        Overdue: ['rgba(235, 92, 92, 0.16)', '#f38280'],
        Draft: ['rgba(148, 163, 184, 0.16)', '#b0bccf'],
      }
    : {
        Paid: ['#e5f3ea', '#196e44'],
        Pending: ['#fbf0db', '#9e650a'],
        Overdue: ['#fbeae9', '#b83f3d'],
        Draft: ['#ece8df', '#5f646e'],
      };
  const c = map[status] || (isDark ? ['#252c3b', '#b8c2d4'] : ['#ebe7de', '#555']);
  return (
    <Chip
      size="small"
      label={'●  ' + status}
      sx={{ height: 24, bgcolor: c[0], color: c[1], fontSize: 11, fontWeight: 600 }}
    />
  );
}

function InvoiceTable({ invoices, money, actions }) {
  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            {['Invoice', 'Customer', 'Date', 'Due date', 'Amount', 'Status', ''].map((x) => (
              <TableCell key={x}>{x}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {invoices.map((r) => (
            <TableRow key={r.id} hover>
              <TableCell sx={{ color: 'var(--accent-text)', fontWeight: 650 }}>{r.no}</TableCell>
              <TableCell>{r.customer}</TableCell>
              <TableCell>{r.date}</TableCell>
              <TableCell>{r.due}</TableCell>
              <TableCell>
                <b>{money(r.amount)}</b>
              </TableCell>
              <TableCell>
                <Status status={r.status} />
              </TableCell>
              <TableCell>{actions?.(r)}</TableCell>
            </TableRow>
          ))}
          {!invoices.length && (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No invoices found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function RecentInvoices({ invoices, money, open }) {
  return (
    <Paper className="panel">
      <div className="panel-head">
        <div>
          <b>Recent invoices</b>
          <small>A snapshot of your latest activity</small>
        </div>
        <Button onClick={() => open('Invoices')}>View all →</Button>
      </div>
      <InvoiceTable invoices={invoices} money={money} />
    </Paper>
  );
}

function InvoicePage({ invoices, all, setDialog, setSelected, remove, exportPDF, money }) {
  return (
    <>
      <Header
        eyebrow="SALES"
        title="Invoices"
        subtitle="Create, track and manage your customer invoices."
        action={
          <Button variant="contained" startIcon={<Add />} onClick={() => setDialog({ type: 'Invoice' })}>
            Create invoice
          </Button>
        }
      />
      <Paper className="panel table-panel">
        <div className="panel-head">
          <div>
            <b>All invoices</b>
            <small>{all.length} invoices in total</small>
          </div>
          <Button startIcon={<FilterList />}>Filter</Button>
        </div>
        <InvoiceTable
          invoices={invoices}
          money={money}
          actions={(r) => (
            <>
              <IconButton size="small" onClick={() => setSelected({ type: 'Invoice', item: r })}>
                <Visibility fontSize="small" />
              </IconButton>
              <IconButton size="small" onClick={() => exportPDF(r)}>
                <FileDownload fontSize="small" />
              </IconButton>
              <IconButton size="small" onClick={() => remove('Invoice', r.id)}>
                <Delete fontSize="small" />
              </IconButton>
            </>
          )}
        />
      </Paper>
    </>
  );
}

function TablePage({ title, subtitle, button, rows, columns, render, add, edit, del, view }) {
  return (
    <>
      <Header
        eyebrow="DIRECTORY"
        title={title}
        subtitle={subtitle}
        action={
          <Button variant="contained" startIcon={<Add />} onClick={add}>
            {button}
          </Button>
        }
      />
      <Paper className="panel table-panel">
        <div className="panel-head">
          <div>
            <b>{title} list</b>
            <small>{rows.length} records</small>
          </div>
        </div>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {columns.map((c) => (
                  <TableCell key={c}>{c}</TableCell>
                ))}
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id} hover>
                  {render(r).props.children.map((v, i) => (
                    <TableCell
                      key={i}
                      sx={{
                        maxWidth: 220,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {v}
                    </TableCell>
                  ))}
                  <TableCell align="right">
                    {view && (
                      <IconButton size="small" onClick={() => view(r)}>
                        <Visibility fontSize="small" />
                      </IconButton>
                    )}
                    <IconButton size="small" onClick={() => edit(r)}>
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => del(r)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {!rows.length && (
                <TableRow>
                  <TableCell colSpan={columns.length + 1} align="center" sx={{ py: 5 }}>
                    No records yet. Use “{button}” to add one.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </>
  );
}

function ExpensePage({ expenses, total, money, add, edit, del }) {
  return (
    <>
      <Header
        eyebrow="OPERATIONS"
        title="Expenses"
        subtitle="Keep track of business spending in one place."
        action={
          <Button variant="contained" startIcon={<Add />} onClick={add}>
            Add expense
          </Button>
        }
      />
      <Paper className="expense-summary">
        <div className="expense-icon">
          <Payments />
        </div>
        <div>
          <small>Total recorded expenses</small>
          <h2>{money(total)}</h2>
        </div>
        <small style={{ marginLeft: 'auto' }}>Across {expenses.length} transactions</small>
      </Paper>
      <Paper className="panel table-panel">
        <div className="panel-head">
          <div>
            <b>Expense records</b>
            <small>Review or update your transactions</small>
          </div>
        </div>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {['Expense', 'Category', 'Amount', 'Date', 'Payment method', 'Description', ''].map(
                  (x) => (
                    <TableCell key={x}>{x}</TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {expenses.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>
                    <b>{r.name}</b>
                  </TableCell>
                  <TableCell>{r.category}</TableCell>
                  <TableCell>
                    <b>{money(r.amount)}</b>
                  </TableCell>
                  <TableCell>{r.date}</TableCell>
                  <TableCell>{r.method}</TableCell>
                  <TableCell>{r.desc}</TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => edit(r)}>
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton size="small" onClick={() => del(r.id)}>
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </>
  );
}

function Reports({ invoices, expenses, money }) {
  const ct = useChartTheme();
  return (
    <>
      <Header
        eyebrow="INSIGHTS"
        title="Reports"
        subtitle="A clear view of your business performance."
      />
      <Grid container spacing={2} className="stat-grid">
        <Metric
          label="Total revenue"
          value={money(
            172000 + invoices.filter((i) => i.status === 'Paid').reduce((a, b) => a + b.amount, 0)
          )}
          change="12.8%"
        />
        <Metric
          label="Total expenses"
          value={money(expenses.reduce((a, b) => a + b.amount, 0))}
        />
        <Metric label="Paid invoices" value={invoices.filter((i) => i.status === 'Paid').length} />
        <Metric
          label="Pending invoices"
          value={invoices.filter((i) => i.status !== 'Paid').length}
        />
      </Grid>
      <Paper className="panel">
        <div className="panel-head">
          <div>
            <b>Monthly revenue</b>
            <small>Revenue generated over the last six months</small>
          </div>
        </div>
        <div className="chart report-chart">
          <ResponsiveContainer>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="revReport" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={ct.gradientStart} stopOpacity={ct.gradientOpacity} />
                  <stop offset="100%" stopColor={ct.gradientStart} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={ct.gridColor} vertical={false} />
              <XAxis dataKey="month" tick={ct.tickStyle} />
              <YAxis tick={ct.tickStyle} tickFormatter={(v) => '₹' + v / 1000 + 'k'} />
              <Tooltip
                formatter={money}
                contentStyle={ct.tooltipStyle}
                itemStyle={{ color: ct.strokeColor }}
              />
              <Area
                dataKey="revenue"
                stroke={ct.strokeColor}
                strokeWidth={2.5}
                fill="url(#revReport)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Paper>
    </>
  );
}

function Settings({ notify, themeMode, onChangeTheme }) {
  const [tab, setTab] = useState(0);
  const [name, setName] = useState('Northstar Creative Studio');

  const headings = [
    ['Business information', 'These details appear on your invoices.'],
    ['Invoice preferences', 'Configure numbering, payment terms and footer notes.'],
    ['Workspace theme', 'Choose between the warm off-white theme or dark mode.'],
  ];

  return (
    <>
      <Header
        eyebrow="PREFERENCES"
        title="Settings"
        subtitle="Manage your business details and invoice preferences."
      />
      <Tabs
        value={tab}
        onChange={(e, v) => setTab(v)}
        sx={{ mb: 2, borderBottom: '1px solid', borderColor: 'divider' }}
      >
        <Tab label="Business profile" />
        <Tab label="Invoice settings" />
        <Tab label="Appearance" />
      </Tabs>
      <Paper className="settings-card">
        <b>{headings[tab][0]}</b>
        <p>{headings[tab][1]}</p>
        {tab === 1 ? (
          <Stack spacing={2}>
            <TextField label="Invoice number prefix" defaultValue="INV-2025-" fullWidth />
            <TextField label="Default payment terms" select defaultValue="14" fullWidth>
              <MenuItem value="7">7 days</MenuItem>
              <MenuItem value="14">14 days</MenuItem>
              <MenuItem value="30">30 days</MenuItem>
            </TextField>
            <TextField label="Default currency" value="INR — Indian Rupee (₹)" fullWidth />
            <TextField
              label="Invoice footer note"
              defaultValue="Thank you for your business."
              fullWidth
            />
            <Button
              variant="contained"
              onClick={() => notify('Invoice settings saved')}
              sx={{ alignSelf: 'flex-start' }}
            >
              Save changes
            </Button>
          </Stack>
        ) : tab === 2 ? (
          <div className="theme-choice-grid" role="radiogroup" aria-label="Theme preference">
            <button
              type="button"
              role="radio"
              aria-checked={themeMode === 'light'}
              className={`theme-choice${themeMode === 'light' ? ' active' : ''}`}
              onClick={() => onChangeTheme('light')}
            >
              <div className="theme-preview theme-preview-light">
                <div className="theme-preview-bar" style={{ background: '#ded9ce' }} />
                <div className="theme-preview-card" style={{ background: '#faf8f4' }}>
                  <span className="theme-preview-dot" style={{ background: '#315fce' }} />
                </div>
              </div>
              <b>Off-white (Default)</b>
              <small>Soft warm alabaster & ivory surfaces</small>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={themeMode === 'dark'}
              className={`theme-choice${themeMode === 'dark' ? ' active' : ''}`}
              onClick={() => onChangeTheme('dark')}
            >
              <div className="theme-preview theme-preview-dark">
                <div className="theme-preview-bar" style={{ background: '#262e3d' }} />
                <div className="theme-preview-card" style={{ background: '#161b24' }}>
                  <span className="theme-preview-dot" style={{ background: '#82a6ff' }} />
                </div>
              </div>
              <b>Dark theme</b>
              <small>Low-glare charcoal slate workspace</small>
            </button>
          </div>
        ) : (
          <Stack spacing={2}>
            <Box className="logo-upload">
              <Avatar
                variant="rounded"
                sx={{ bgcolor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              >
                <Business />
              </Avatar>
              <Box>
                <b>Business logo</b>
                <small>PNG or JPG, up to 2 MB</small>
              </Box>
              <Button variant="outlined" startIcon={<CloudUpload />}>
                Upload logo
              </Button>
            </Box>
            <TextField
              label="Business name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Business address"
              defaultValue="204, Scheme No. 54, Indore, Madhya Pradesh 452010"
              fullWidth
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="Email address" defaultValue="hello@northstarstudio.in" fullWidth />
              </Grid>
              <Grid item xs={6}>
                <TextField label="Phone number" defaultValue="+91 731 456 7890" fullWidth />
              </Grid>
            </Grid>
            <TextField label="GSTIN" defaultValue="23AAFCN2134L1ZQ" fullWidth />
            <Button
              variant="contained"
              onClick={() => notify('Business settings saved')}
              sx={{ alignSelf: 'flex-start' }}
            >
              Save changes
            </Button>
          </Stack>
        )}
      </Paper>
    </>
  );
}

function Detail({ item, money }) {
  return (
    <Stack spacing={1.5} sx={{ py: 2 }}>
      {Object.entries(item)
        .filter(([k]) => k !== 'id')
        .map(([k, v]) => (
          <Stack direction="row" justifyContent="space-between" key={k}>
            <span>{k}</span>
            <b>{k === 'amount' ? money(v) : String(v)}</b>
          </Stack>
        ))}
    </Stack>
  );
}

function EntityForm({ type, item, customers, products, save, preview, notify }) {
  const [data, setData] = useState(item || { status: 'Pending', gst: 18, quantity: 1, discount: 0 });
  const change = (key, val) => setData((d) => ({ ...d, [key]: val }));
  const field = (label, key, opts = {}) => (
    <TextField
      label={label}
      value={data[key] ?? ''}
      onChange={(e) => change(key, e.target.value)}
      fullWidth
      size="small"
      {...opts}
    />
  );

  const [lines, setLines] = useState([
    { name: 'Brand identity design', qty: 1, price: 24000, gst: 18 },
  ]);
  const subtotal = lines.reduce((s, l) => s + Number(l.qty || 0) * Number(l.price || 0), 0);
  const tax = lines.reduce(
    (s, l) => s + (Number(l.qty || 0) * Number(l.price || 0) * Number(l.gst || 0)) / 100,
    0
  );
  const discount = Number(data.discount || 0);
  const total = subtotal + tax - discount;

  if (type === 'Invoice')
    return (
      <Stack spacing={2} sx={{ pt: 1 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              label="Select customer"
              value={data.customer || ''}
              onChange={(e) => change('customer', e.target.value)}
              fullWidth
              size="small"
            >
              {customers.map((c) => (
                <MenuItem key={c.id} value={c.name}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            {field('Invoice number', 'no', { placeholder: 'INV-2025-043' })}
          </Grid>
          <Grid item xs={12} sm={6}>
            {field('Invoice date', 'date', { type: 'date', InputLabelProps: { shrink: true } })}
          </Grid>
          <Grid item xs={12} sm={6}>
            {field('Due date', 'due', { type: 'date', InputLabelProps: { shrink: true } })}
          </Grid>
        </Grid>
        <Divider />
        <Typography fontWeight={650} fontSize={14}>
          Items & services
        </Typography>
        {lines.map((line, i) => (
          <Grid container spacing={1} key={i} alignItems="center">
            <Grid item xs={12} sm={4}>
              <TextField
                select
                size="small"
                label="Product or service"
                value={line.name}
                onChange={(e) =>
                  setLines((a) =>
                    a.map((x, j) =>
                      j === i
                        ? {
                            ...x,
                            name: e.target.value,
                            price: products.find((p) => p.name === e.target.value)?.price || 0,
                            gst: products.find((p) => p.name === e.target.value)?.gst || 18,
                          }
                        : x
                    )
                  )
                }
                fullWidth
              >
                {products.map((p) => (
                  <MenuItem key={p.id} value={p.name}>
                    {p.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={4} sm={2}>
              <TextField
                size="small"
                label="Qty"
                type="number"
                value={line.qty}
                onChange={(e) =>
                  setLines((a) => a.map((x, j) => (j === i ? { ...x, qty: e.target.value } : x)))
                }
                fullWidth
              />
            </Grid>
            <Grid item xs={4} sm={2}>
              <TextField
                size="small"
                label="Price (₹)"
                type="number"
                value={line.price}
                onChange={(e) =>
                  setLines((a) => a.map((x, j) => (j === i ? { ...x, price: e.target.value } : x)))
                }
                fullWidth
              />
            </Grid>
            <Grid item xs={3} sm={2}>
              <TextField
                size="small"
                label="GST %"
                type="number"
                value={line.gst}
                onChange={(e) =>
                  setLines((a) => a.map((x, j) => (j === i ? { ...x, gst: e.target.value } : x)))
                }
                fullWidth
              />
            </Grid>
            <Grid item xs={1}>
              <IconButton onClick={() => setLines((a) => a.filter((_, j) => i !== j))}>
                <Delete fontSize="small" />
              </IconButton>
            </Grid>
          </Grid>
        ))}
        <Button
          startIcon={<Add />}
          onClick={() =>
            setLines((a) => [
              ...a,
              { name: products[0]?.name || '', qty: 1, price: products[0]?.price || 0, gst: 18 },
            ])
          }
          sx={{ alignSelf: 'flex-start' }}
        >
          Add line item
        </Button>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            {field('Discount (₹)', 'discount', { type: 'number' })}
          </Grid>
          <Grid item xs={6}>
            <TextField
              select
              label="Status"
              value={data.status || 'Pending'}
              onChange={(e) => change('status', e.target.value)}
              fullWidth
              size="small"
            >
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Paid">Paid</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
            </TextField>
          </Grid>
        </Grid>
        <Box className="invoice-totals">
          <Stack direction="row" justifyContent="space-between">
            <span>Subtotal</span>
            <b>{money(subtotal)}</b>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <span>GST</span>
            <b>{money(tax)}</b>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <span>Discount</span>
            <b>− {money(discount)}</b>
          </Stack>
          <Divider />
          <Stack direction="row" justifyContent="space-between">
            <b>Grand total</b>
            <b>{money(total)}</b>
          </Stack>
        </Box>
        <DialogActions sx={{ px: 0 }}>
          <Button
            onClick={() =>
              preview({
                no: data.no,
                customer: data.customer,
                amount: total,
                date: data.date,
                due: data.due,
                lineName: lines.map((x) => x.name).join(', '),
              })
            }
          >
            Preview / download PDF
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              if (!data.customer) {
                notify('Please select a customer');
                return;
              }
              save('Invoice', {
                ...data,
                id: item?.id,
                no: data.no || `INV-2025-${String(Date.now()).slice(-3)}`,
                date: data.date || new Date().toISOString().slice(0, 10),
                amount: total,
              });
            }}
          >
            Save invoice
          </Button>
        </DialogActions>
      </Stack>
    );

  return (
    <Stack spacing={2} sx={{ pt: 1 }}>
      {type === 'Customer' ? (
        <>
          {field('Customer name', 'name')}
          {field('Email address', 'email', { type: 'email' })}
          {field('Phone number', 'phone')}
          {field('GSTIN', 'gstin')}
          {field('Address', 'address', { multiline: true, minRows: 2 })}
        </>
      ) : type === 'Product' ? (
        <>
          {field('Product name', 'name')}
          {field('Description', 'desc', { multiline: true, minRows: 2 })}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              {field('Price (₹)', 'price', { type: 'number' })}
            </Grid>
            <Grid item xs={6}>
              {field('GST percentage', 'gst', { type: 'number' })}
            </Grid>
          </Grid>
          {field('Unit', 'unit')}
        </>
      ) : (
        <>
          {field('Expense name', 'name')}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                select
                label="Category"
                value={data.category || 'Office'}
                onChange={(e) => change('category', e.target.value)}
                fullWidth
                size="small"
              >
                {['Office', 'Software', 'Travel', 'Utilities', 'Marketing', 'Other'].map((v) => (
                  <MenuItem key={v} value={v}>
                    {v}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6}>
              {field('Amount (₹)', 'amount', { type: 'number' })}
            </Grid>
          </Grid>
          {field('Date', 'date', { type: 'date', InputLabelProps: { shrink: true } })}
          <TextField
            select
            label="Payment method"
            value={data.method || 'UPI'}
            onChange={(e) => change('method', e.target.value)}
            fullWidth
            size="small"
          >
            {['UPI', 'Credit card', 'Bank transfer', 'Cash'].map((v) => (
              <MenuItem key={v} value={v}>
                {v}
              </MenuItem>
            ))}
          </TextField>
          {field('Description', 'desc', { multiline: true, minRows: 2 })}
        </>
      )}
      <DialogActions sx={{ px: 0 }}>
        <Button onClick={() => {}}>Cancel</Button>
        <Button
          variant="contained"
          onClick={() =>
            save(type, {
              ...data,
              amount: Number(data.amount || 0),
              price: Number(data.price || 0),
              gst: Number(data.gst || 0),
            })
          }
        >
          Save {type.toLowerCase()}
        </Button>
      </DialogActions>
    </Stack>
  );
}

function Login() {
  const [mode, setMode] = useState('Login');
  return (
    <Box className="auth-wrap">
      <Paper className="auth-card">
        <Box className="brand-mark">N</Box>
        <Typography variant="h5" mt={2}>
          {mode === 'Login'
            ? 'Welcome back'
            : mode === 'Register'
            ? 'Create your account'
            : 'Reset your password'}
        </Typography>
        <Typography color="text.secondary" fontSize={13} mt={0.6} mb={3}>
          {mode === 'Login'
            ? 'Sign in to your Northstar workspace.'
            : 'Enter your details to continue.'}
        </Typography>
        {mode === 'Register' && <TextField label="Your name" fullWidth margin="dense" />}
        <TextField label="Work email" fullWidth margin="dense" />
        <TextField label="Password" type="password" fullWidth margin="dense" sx={{ mb: 2 }} />
        <Button
          variant="contained"
          fullWidth
          onClick={() => alert('Demo authentication — connect your backend to sign in.')}
        >
          {mode}
        </Button>
        <Stack direction="row" justifyContent="space-between" mt={2}>
          <Button size="small" onClick={() => setMode('Forgot password')}>
            Forgot password?
          </Button>
          <Button size="small" onClick={() => setMode(mode === 'Login' ? 'Register' : 'Login')}>
            {mode === 'Login' ? 'Create account' : 'Back to login'}
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

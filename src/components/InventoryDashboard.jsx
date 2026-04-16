import { Box, Grid, Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Card, CardContent } from '@mui/material';

export default function InventoryDashboard() {
  const stockData = [
    { id: 1, name: 'SSD Samsung 980 Pro', category: 'Накопичувачі', qty: 15, status: 'В наявності' },
    { id: 2, name: 'ASUS VivoBook 15', category: 'Ноутбуки', qty: 4, status: 'В наявності' },
    { id: 3, name: 'Logitech G502', category: 'Периферія', qty: 0, status: 'Відсутній' },
  ];

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Card sx={{ bgcolor: '#1976d2', color: 'white' }}>
          <CardContent>
            <Typography variant="h6">Всього позицій</Typography>
            <Typography variant="h4">{ stockData.reduce((sum, stock) => sum + stock.qty, 0) }</Typography>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12}>
        <TableContainer component={Paper}>
          <Box sx={{ p: 2 }}>
            <Typography variant="h6">Актуальні залишки</Typography>
          </Box>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#eeeeee' }}>
                <TableCell>ID</TableCell>
                <TableCell>Назва товару</TableCell>
                <TableCell>Категорія</TableCell>
                <TableCell align="right">Кількість</TableCell>
                <TableCell>Статус</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {stockData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.category}</TableCell>
                  <TableCell align="right">{row.qty}</TableCell>
                  <TableCell sx={{ color: row.qty === 0 ? 'red' : 'inherit' }}>
                    {row.status}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </Grid>
  );
}
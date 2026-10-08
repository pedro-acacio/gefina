import express from 'express';

const invoices = [{
    id: 1,
    amount: 125039,
    status: 'pending',
    issueDate: '07-10-2026',
    dueDate: '05-11-2026',
    customer: {
        name: 'Construtora Meridiano',
        email: 'contato@meridiano.com.br'
    }
}, {
    id: 2,
    amount: 206040,
    status: 'pending',
    issueDate: '03-05-2026',
    dueDate: '10-11-2026',
    customer: {
        name: 'NestWise',
        email: 'contato@nestwise.com.br'
    }
}, {
    id: 3,
    amount: 103405,
    status: 'pending',
    issueDate: '03-10-2026',
    dueDate: '15-11-2026',
    customer: {
        name: 'Volver',
        email: 'contato@volver.com.br'
    }
}];

const app = express();

app.get('/api/health', (request, response) => {
    response.status(200).json({ success: {
        status: 200,
        message: 'Server is running.'
    }});
});

app.get('/api/invoices', (request, response) => {
    response.status(200).json(invoices);
});

app.get('/api/invoices/:id', (request, response) => {
    const id = Number(request.params.id);

    const invoice = invoices.find(element => element.id === id);

    if(!invoice) response.status(404).json({ error: {
        status: 404,
        message: 'Invoice not found.'
    }});

    response.status(200).json(invoice);

});

app.use((request, response) => {
    response.status(404).json({ error: {
        status: 404,
        message: 'Resource not found'
    } });
});

app.listen(3000);

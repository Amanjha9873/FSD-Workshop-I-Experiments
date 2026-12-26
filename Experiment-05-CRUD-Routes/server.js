const http = require('http');

let students = [{ id: 1, name: 'Aarav', age: 20 }];

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const match = req.url.match(/^\/students\/(\d+)$/);
  let body = '';
  req.on('data', (chunk) => (body += chunk));

  req.on('end', () => {
    if (req.url === '/students' && req.method === 'GET') return send(res, 200, students);

    const index = match ? students.findIndex((s) => s.id === Number(match[1])) : -1;

    if (match && req.method === 'DELETE') {
      if (index === -1) return send(res, 404, { message: 'Student not found' });
      students.splice(index, 1);
      return send(res, 200, { message: 'Student deleted' });
    }

    const isPost = req.url === '/students' && req.method === 'POST';
    const isPut = match && req.method === 'PUT';
    if (!isPost && !isPut) return send(res, 404, { message: 'Route not found' });

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return send(res, 400, { message: 'Invalid JSON' });
    }
    if (!data || !data.name || typeof data.age !== 'number') {
      return send(res, 400, { message: 'name and age required' });
    }

    if (isPost) {
      const student = { id: Date.now(), name: data.name, age: data.age };
      students.push(student);
      return send(res, 201, student);
    }

    if (index === -1) return send(res, 404, { message: 'Student not found' });
    students[index] = { id: students[index].id, name: data.name, age: data.age };
    send(res, 200, students[index]);
  });
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));
const fs = require('fs');
const path = require('path');

function readfilecontent(data){
    const filepath = path.join(__dirname, '../templates/tickets.html');

    let html = fs.readFileSync (filepath, 'utf8');
    html = html.replace('{{name}}', data.p_name);
    html = html.replace('{{ticket_number}}', data.ticket_number);
    html = html.replace('{{from}}', data.start_location);
    html = html.replace('{{to}}', data.end_location);
    html = html.replace('{{weather}}', data.weather);
    html = html.replace('{{price}}', data.price);
    return html;
}
module.exports = {readfilecontent};
// Module navigation
function loadModule(module) {
    // Hide module selector
    document.getElementById('moduleSelector').style.display = 'none';
    
    // Hide all modules first
    document.querySelectorAll('.module-content').forEach(module => {
        module.classList.remove('active');
    });
    
    // Show the selected module
    if (module === 'project-board') {
        // Load project-board.html content
        fetch('project-board.html')
            .then(response => response.text())
            .then(html => {
                document.getElementById('project-board-content').innerHTML = html;
                document.getElementById('projectBoardModule').classList.add('active');
            })
            .catch(error => {
                console.error('Error loading Project Board:', error);
                document.getElementById('project-board-content').innerHTML = `
                    <div style="padding: 20px; text-align: center; color: #e74c3c;">
                        <h3>Error Loading Project Board</h3>
                        <p>Failed to load Project Board module. This may occur when opening directly from file system.</p>
                        <p style="margin-top: 15px;">Please use the launch.bat file to run this application.</p>
                    </div>
                `;
                document.getElementById('projectBoardModule').classList.add('active');
            });
    } else if (module === 'kpi-monitor') {
        // Load kpi-monitor.html content
        fetch('kpi-monitor.html')
            .then(response => response.text())
            .then(html => {
                document.getElementById('kpi-monitor-content').innerHTML = html;
                document.getElementById('kpiMonitorModule').classList.add('active');
            })
            .catch(error => {
                console.error('Error loading KPI Monitor:', error);
                document.getElementById('kpi-monitor-content').innerHTML = `
                    <div style="padding: 20px; text-align: center; color: #e74c3c;">
                        <h3>Error Loading KPI Monitor</h3>
                        <p>Failed to load KPI Monitor module. This may occur when opening directly from file system.</p>
                        <p style="margin-top: 15px;">Please use the launch.bat file to run this application.</p>
                    </div>
                `;
                document.getElementById('kpiMonitorModule').classList.add('active');
            });
    }
}

function showModuleSelector() {
    // Hide all modules
    document.querySelectorAll('.module-content').forEach(module => {
        module.classList.remove('active');
    });
    
    // Show module selector
    document.getElementById('moduleSelector').style.display = 'grid';
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Check if running from file system
    if (window.location.protocol === 'file:') {
        const warning = `
            <div style="background: #fff8e6; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; border-radius: 4px;">
                <strong>Important:</strong> This application works best when run through the launch.bat file.<br>
                Opening directly from file system may cause issues with module loading.<br>
                <small style="color: #666;">(This is due to browser security restrictions on local files)</small>
            </div>
        `;
        document.querySelector('.app-container').insertAdjacentHTML('afterbegin', warning);
    }
    
    // Add back button functionality to prevent browser navigation issues
    window.onpopstate = function() {
        if (document.querySelector('.module-content.active')) {
            showModuleSelector();
        }
    };
});
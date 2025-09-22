# Smart Hire

A comprehensive platform that connects educational institutes with qualified teachers through an intelligent hiring system. The platform features automated candidate screening, custom test generation, real-time communication, and AI-powered matching to streamline the teacher hiring process.

## 🚀 Features

- **Smart Job Matching**: AI-powered candidate-job matching based on skills and requirements
- **Custom Test Generation**: Institutes can create tailored assessments for candidates
- **Real-time Communication**: Built-in messaging system for seamless interaction
- **Automated Screening**: Intelligent candidate filtering and ranking
- **Security & Monitoring**: Camera integration, proctoring, and face recognition
- **Microservices Architecture**: Scalable backend with multiple specialized services
- **Social Features**: Like, comment, and share functionality
- **Multi-tenant Support**: Separate interfaces for teachers and universities

## 🏗️ Architecture

The platform consists of three main components:

### Backend (Microservices)
- **User Authentication Service** - Handles user registration and login
- **Profile Management Service** - Manages user profiles and information
- **University Profile Service** - Handles institutional profiles
- **Job Posting Service** - Manages job listings and applications
- **Post Service** - Social media-style posting functionality
- **Feed Service** - News feed and content delivery
- **Like/Comment Service** - Social interactions
- **Quiz Engine** - Test creation and management
- **Messenger Service** - Real-time communication
- **Email Service** - Notification system

### Frontend
- **Teacher Interface** (`smarthire`) - Teacher-facing application
- **University Interface** (`universityside`) - Institution-facing application

### AI Model
- **Machine Learning Component** - Intelligent candidate matching and scoring

## 📋 Prerequisites

### System Requirements
- **Python 3.12** - For AI model and backend services
- **Node.js** - For frontend applications
- **Docker & Docker Compose** - For containerized deployment
- **PostgreSQL** - Database management
- **Kafka** - Event streaming platform
- **WSL2** - For Docker support on Windows

### Software Installation

#### 1. Install Python 3.12
Download and install Python 3.12 from the official website:
https://www.python.org/downloads/

#### 2. Install Poetry (Python Package Manager)
```bash
# Install Poetry
curl -sSL https://install.python-poetry.org | python3 -

# Add Poetry to PATH (Add to system environment variables)
# Poetry installation path: %USERPROFILE%\AppData\Roaming\Python\Scripts
```

#### 3. Enable WSL for Docker Support
```bash
# Enable WSL feature
wsl --install

# Install a Linux distribution (e.g., Ubuntu)
wsl --install -d Ubuntu
```

#### 4. Install Docker
Download and install Docker Desktop from:
https://www.docker.com/products/docker-desktop/

#### 5. Install PgAdmin (PostgreSQL GUI)
Download and install PgAdmin from:
https://www.pgadmin.org/download/

#### 6. Install Node.js
Download and install Node.js LTS from:
https://nodejs.org/

#### 7. Install pnpm (Node Package Manager)
```bash
# Install pnpm globally
npm install -g pnpm
```

#### 8. Install Anaconda
Download and install Anaconda from:
https://www.anaconda.com/products/distribution

## 🚀 Quick Start

### Backend Setup

#### 1. Start the Infrastructure
```bash
# Navigate to the project root
cd SmartHire

# Build and start all services
docker compose up --build
```

This will start:
- **Kafka Cluster** (3 brokers) on ports 29092, 39092, 49092
- **Kafka UI** on http://localhost:8080
- **Schema Registry** on http://localhost:8081
- **PostgreSQL Databases** on ports 5433-5440
- **Microservices** on ports 8000-8009

#### 2. Create Kafka Topics
1. Open Kafka UI: http://localhost:8080
2. Navigate to "Topics" tab
3. Create topics as defined in each microservice's `.env` file

#### 3. Configure Database Connections
Open PgAdmin and configure the following connections:

**Connection Settings:**
- **Host name/address**: localhost
- **Port**: 5433 (not the default 5432)
- **Maintenance database**: mydatabase
- **Username**: ziakhan
- **Password**: my_password

**Update Environment Variables:**
In each microservice's `.env` file, update the `DATABASE_URL` variable to match your PostgreSQL container configuration:

```env
# Example for uni_profile_management_service
DATABASE_URL="postgresql://uniPfileServiceUser:unipflpass@PostgresContt:5432/uniprofiledb"
```

### Frontend Setup

#### Teacher Interface (smarthire)
```bash
# Navigate to teacher interface directory
cd smarthire

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

#### University Interface (universityside)
```bash
# Navigate to university interface directory
cd universityside

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

### AI Model Setup

#### 1. Create Virtual Environment
```bash
# Open Anaconda Prompt (PowerShell)
conda create -n smart_hire_ai python=3.7
conda activate smart_hire_ai
```

#### 2. Install Dependencies
```bash
# Navigate to AI model directory
cd ai_model

# Install required packages
pip install -r requirements.txt
```

#### 3. Run AI Model
```bash
python main.py
```

## 🔧 Configuration

### Environment Variables
Each microservice has its own `.env` file with specific configuration:

- **Database URLs** - PostgreSQL connection strings
- **Kafka Topics** - Event streaming topics
- **Service Ports** - API endpoints
- **Security Settings** - Authentication and authorization

### Database Schema
The system uses multiple PostgreSQL databases:

| Service | Database | Port | Container |
|---------|----------|------|-----------|
| Post Service | postservice | 5434 | PostgresContt |
| Like/Comment | lkcmtservice | 5433 | lkcmtContt |
| User Auth | uauthdb | 5435 | UserAuthService |
| Profile | profiledb | 5436 | ProfileService |
| Feed | feeddb | 5437 | feedSrviceCont |
| Uni Profile | uniprofiledb | 5438 | uniProfileSrviceCont |
| Quiz Engine | quizenginedb | 5439 | quizengineCont |
| Messenger | messagesdb | 5440 | PostgresMesg |

### Kafka Configuration
- **Brokers**: kafka-1:19092, kafka-2:19092, kafka-3:19092
- **UI**: http://localhost:8080
- **Schema Registry**: http://localhost:8081

## 📊 API Endpoints

### Core Services
- **User Auth Service**: http://localhost:8002
- **Profile Management**: http://localhost:8004
- **University Profile**: http://localhost:8006
- **Job Posting**: http://localhost:8007
- **Post Service**: http://localhost:8000
- **Feed Service**: http://localhost:8005
- **Like/Comment**: http://localhost:8001
- **Quiz Engine**: http://localhost:8008
- **Messenger**: http://localhost:8009

## 🔒 Security Features

- **Camera Integration** - Real-time monitoring during tests
- **Proctoring System** - Automated test supervision
- **Face Recognition** - Identity verification
- **Secure Authentication** - JWT-based auth system
- **Data Encryption** - Sensitive data protection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## 🔄 Development Workflow

1. **Backend Development**:
   ```bash
   # Start services
   docker compose up --build

   # View logs
   docker compose logs -f [service_name]

   # Restart specific service
   docker compose restart [service_name]
   ```

2. **Frontend Development**:
   ```bash
   # Teacher interface
   cd smarthire && pnpm run dev

   # University interface
   cd universityside && pnpm run dev
   ```

3. **AI Model Development**:
   ```bash
   conda activate smart_hire_ai
   python main.py
   ```

## 📈 Monitoring

- **Kafka UI**: http://localhost:8080 - Monitor topics and messages
- **PgAdmin**: Connect to databases for data inspection
- **Docker Desktop**: Monitor container health and logs
- **Application Logs**: Check individual service logs via Docker

## 🐛 Troubleshooting

### Common Issues

1. **Port Conflicts**:
   - Ensure no other services are using ports 8000-8009, 5433-5440, 8080-8081
   - Check with `netstat -ano | findstr :PORT`

2. **Database Connection Issues**:
   - Verify PostgreSQL containers are running
   - Check database credentials in `.env` files
   - Ensure PgAdmin connection settings are correct

3. **Kafka Topics Not Found**:
   - Create topics manually via Kafka UI
   - Check topic names in service `.env` files

4. **Frontend Build Issues**:
   - Clear pnpm cache: `pnpm store prune`
   - Reinstall dependencies: `pnpm install`

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Kafka Documentation](https://kafka.apache.org/documentation/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://reactjs.org/docs/)

---

**Smart Hire** - Revolutionizing teacher recruitment through intelligent automation and seamless connectivity.

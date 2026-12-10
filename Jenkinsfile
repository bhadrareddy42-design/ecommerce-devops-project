
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/1 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'
                checkout scm
            }
        }

        stage('Deploy to App EC2') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'app-server-ssh',
                        keyFileVariable: 'SSH_KEY'
                    )
                ]) {
                    sh '''
                        ssh -i "$SSH_KEY" \
                          -o BatchMode=yes \
                          -o StrictHostKeyChecking=accept-new \
                          ubuntu@172-31-38-45 \
                          'cd /home/ubuntu/ecommerce-project &&
                           git pull origin main &&
                           sudo docker compose up -d --build &&
                           sudo docker compose ps'
                    '''
                }
            }
        }

        stage('Verify Application') {
            steps {
                sh '''
                    echo "Checking application health..."
                    curl --fail --retry 5 --retry-delay 5 \
                      http://172-31-38-45/api/health
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: E-Commerce application deployed!'
        }
        failure {
            echo 'FAILED: Check the Jenkins Console Output.'
        }
    }
}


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

        // Stage 1: Checkout
        stage('Checkout') {
            steps {
                echo 'Checking out source code from GitHub'
                checkout scm
            }
        }

        // Stage 2: Deploy Application
        stage('Deploy to App EC2') {
            steps {
                withCredentials([
                    sshUserPrivateKey(
                        credentialsId: 'app-server-ssh',
                        keyFileVariable: 'SSH_KEY',
                        usernameVariable: 'SSH_USER'
                    )
                ]) {
                    sh '''
                        set -e

                        echo "Connecting to Application EC2..."

                        ssh -i "$SSH_KEY" \
                            -o BatchMode=yes \
                            -o StrictHostKeyChecking=accept-new \
                            "$SSH_USER@172.31.38.45" \
                            'cd /home/ubuntu/ecommerce-project && \
                            git pull origin main && \
                            sudo docker compose up -d --build && \
                            sudo docker compose ps'

                        echo "Deployment completed successfully!"
                    '''
                }
            }
        }

        // Stage 3: Verify Application
        stage('Verify Application') {
            steps {
                sh '''
                    set -e

                    echo "Checking application health..."

                    curl --fail \
                         --silent \
                         --show-error \
                         --retry 5 \
                         --retry-delay 5 \
                         --retry-connrefused \
                         http://172.31.38.45/api/health

                    echo ""
                    echo "Application health check PASSED!"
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

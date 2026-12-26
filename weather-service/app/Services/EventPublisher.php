<?php

namespace App\Services;

use Illuminate\Support\Facades\Log;
use PhpAmqpLib\Connection\AMQPStreamConnection;
use PhpAmqpLib\Message\AMQPMessage;
use Throwable;

class EventPublisher
{
    public function weatherUpdated(array $payload): void
    {
        try {
            $config = config('services.rabbitmq');
            $connection = new AMQPStreamConnection(
                $config['host'],
                $config['port'],
                $config['user'],
                $config['password'],
            );
            $channel = $connection->channel();
            $channel->exchange_declare('weather.events', 'topic', false, true, false);
            $channel->basic_publish(new AMQPMessage(json_encode($payload)), 'weather.events', 'weather.updated');
            $channel->close();
            $connection->close();

            Log::info('Event weather.updated terkirim', ['location' => $payload['location_key']]);
        } catch (Throwable $e) {
            Log::error('Gagal mengirim event', ['error' => $e->getMessage()]);
        }
    }
}
